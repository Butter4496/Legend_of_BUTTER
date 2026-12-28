package io.github.butter4496.legendofbutter;

import java.io.FileOutputStream;
import java.util.zip.ZipFile;

// Desktop test only. Exercise the identical streaming writer with APK
// assets instead of Android's AssetManager, without packaging this class.
public final class VerifyPortable {
    public static void main(String[] args) throws Exception {
        try (ZipFile apk = new ZipFile(args[0]);
             FileOutputStream html = new FileOutputStream(args[1])) {
            PortableGame.write(file -> apk.getInputStream(apk.getEntry("assets/" + file)), html);
        }
    }
}
