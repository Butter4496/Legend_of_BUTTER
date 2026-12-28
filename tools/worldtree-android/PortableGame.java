package io.github.butter4496.legendofbutter;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.BufferedReader;
import java.io.FilterOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.GZIPOutputStream;

/** Both the WebView and offline export read only the packaged G assets. */
final class PortableGame {
    private static final Pattern RESOURCE = Pattern.compile("g/[0-9a-f]{16}\\.(js|png|svg|webp|woff2)");
    private static final Pattern RETRY = Pattern.compile("(g/[0-9a-f]{16}\\.(?:png|svg|webp))\\?retry=[1-9][0-9]*");
    private static final Pattern REFERENCE = Pattern.compile("\\./(" + RESOURCE.pattern() + ")");

    // imageAt() changes the URL on a retry. The cache key may differ, but
    // the local APK entry is immutable. Never forward a query to AssetManager.
    static String resourcePath(String relative) {
        if (RESOURCE.matcher(relative).matches()) return relative;
        Matcher retry = RETRY.matcher(relative);
        return retry.matches() ? retry.group(1) : null;
    }

    interface Assets {
        InputStream open(String file) throws IOException;
    }

    static String mime(String file) {
        switch (file.substring(file.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "woff2": return "font/woff2";
            case "webp": return "image/webp";
            default: throw new IllegalArgumentException("Unknown game file type");
        }
    }

    // Stream one resource at a time. The game engine is gzip+base64 like
    // file.js expects. No WebView, account, local storage or network reads.
    static void write(Assets assets, OutputStream document) throws IOException {
        byte[] buffer = new byte[32768];
        OutputStream out = new BufferedOutputStream(document, buffer.length);
        // Closing each encoder writes its final base64 padding. The document
        // itself must stay open for the following HTML and assets.
        OutputStream part = new FilterOutputStream(out) {
            @Override public void write(byte[] b, int off, int len) throws IOException {
                out.write(b, off, len);
            }
            @Override public void close() {}
        };
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(
                assets.open("browser.tpl"), StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                Matcher reference = REFERENCE.matcher(line);
                int start = 0;
                while (reference.find()) {
                    out.write(line.substring(start, reference.start()).getBytes(StandardCharsets.UTF_8));
                    String file = reference.group(1);
                    boolean engine = file.endsWith(".js");
                    if (!engine) {
                        out.write(("data:" + mime(file) + ";base64,").getBytes(StandardCharsets.US_ASCII));
                    }
                    OutputStream base64 = Base64.getEncoder().wrap(part);
                    try (InputStream input = new BufferedInputStream(assets.open(file));
                         OutputStream target = engine ? new GZIPOutputStream(base64, buffer.length) : base64) {
                        int n;
                        while ((n = input.read(buffer)) != -1) target.write(buffer, 0, n);
                    }
                    start = reference.end();
                }
                out.write(line.substring(start).getBytes(StandardCharsets.UTF_8));
                out.write('\n');
            }
        }
        out.flush();
    }
}
