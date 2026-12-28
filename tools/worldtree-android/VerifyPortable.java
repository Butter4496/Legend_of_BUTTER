package io.github.butter4496.legendofbutter;

import java.io.FileOutputStream;
import java.util.zip.ZipFile;

// Desktop test only. Exercise the identical streaming writer with APK
// assets instead of Android's AssetManager, without packaging this class.
public final class VerifyPortable {
    public static void main(String[] args) throws Exception {
        String photo = "g/9ef45d2183c06ab7.webp";
        for (String suffix : new String[]{"", "?retry=1", "?retry=2", "?retry=12"}) {
            if (!photo.equals(PortableGame.resourcePath(photo + suffix)))
                throw new AssertionError("Rejected image " + suffix);
        }
        for (String invalid : new String[]{"worldtree.html", "browser.tpl", "../" + photo, photo + "/../",
                photo + "?other=1", photo + "?retry=x", photo + "?retry=1&file=browser.tpl",
                photo + "%3Fretry%3D1", photo.replace(".webp", ".js?retry=1")}) {
            if (PortableGame.resourcePath(invalid) != null) throw new AssertionError("Unexpected path " + invalid);
        }
        try (ZipFile apk = new ZipFile(args[0]);
             FileOutputStream html = new FileOutputStream(args[1])) {
            PortableGame.write(file -> apk.getInputStream(apk.getEntry("assets/" + file)), html);
        }
    }
}
