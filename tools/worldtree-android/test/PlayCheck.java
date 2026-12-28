package io.github.butter4496.deviceplayqa;

import android.app.Activity;
import android.app.Instrumentation;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.Log;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebView;
import android.webkit.WebViewRenderProcess;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;

/** On an isolated emulator, drive the installed release by Android input.
 * WebView evaluation only reads layout and progress. No game test hooks. */
public final class PlayCheck extends Instrumentation {
    private static final String TAG = "ButterTest";
    private static final String KEY = "butter.elias-treasures.v1";
    private static final String BASE = "playtest.G.369." + KEY;
    private static final String ACTIVE = "JSON.parse(window.g369store.getItem('" + KEY + "'))";
    private static final String TITLE = "!!document.querySelector('#menuG[data-records-ready] [data-start=story]')";
    private static final String FIELD = "!!document.querySelector('main[aria-busy=false]') && !!window.g369store"
            + " && !document.querySelector('#menuG')";
    private Activity app;
    private String mode;
    private String slot;
    private boolean capture;
    private int taps;

    @Override public void onCreate(Bundle args) {
        super.onCreate(args);
        mode = args.getString("mode", "launch");
        slot = args.getString("slot", "1");
        capture = "yes".equals(args.getString("shots"));
        start();
    }

    private void report(String text) {
        Log.i(TAG, text);
        Bundle status = new Bundle();
        status.putString(REPORT_KEY_STREAMRESULT, "\n" + text);
        sendStatus(1, status);
    }

    private static void check(boolean ok, String reason) {
        if (!ok) throw new AssertionError(reason);
    }

    private static WebView findWebView(View view) {
        if (view instanceof WebView) return (WebView)view;
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup)view;
            for (int i = 0; i < group.getChildCount(); i++) {
                WebView child = findWebView(group.getChildAt(i));
                if (child != null) return child;
            }
        }
        return null;
    }

    private WebView game() {
        return findWebView(app.getWindow().getDecorView());
    }

    private String read(String expression) throws Exception {
        CountDownLatch done = new CountDownLatch(1);
        AtomicReference<String> value = new AtomicReference<>();
        runOnMainSync(() -> {
            WebView web = game();
            if (web == null) { done.countDown(); return; }
            web.evaluateJavascript("(()=>{try{return (" + expression + ")}catch(e){return null}})()", s -> {
                value.set(s);
                done.countDown();
            });
        });
        check(done.await(60, TimeUnit.SECONDS), "WebView did not answer " + expression);
        return value.get() == null ? "null" : value.get();
    }

    private boolean yes(String expression) throws Exception {
        return "true".equals(read(expression));
    }

    private String summary() throws Exception {
        return read("(s=>[s.scene,s.p.x,s.p.y,s.hp,s.owned,s.expedition.bloom,s.cleared,"
                + "s.purse.gold,s.purse.stones,s.intro])(" + ACTIVE + ")");
    }

    private void until(String condition) throws Exception {
        long end = SystemClock.uptimeMillis() + (condition.equals(FIELD) ? 200000 : 60000);
        do {
            if (yes(condition)) return;
            if (condition.equals(FIELD) && yes("!!document.querySelector('#retryArt:not([hidden])')?.offsetWidth")) {
                report("RETRIES " + read("performance.getEntriesByType('resource').filter(e=>e.name.includes('?retry='))"
                        + ".slice(-12).map(e=>[e.name.split('/').pop(),Math.round(e.duration)])"));
                throw new AssertionError("Loading the scene failed");
            }
            SystemClock.sleep(160);
        } while (SystemClock.uptimeMillis() < end);
        throw new AssertionError("Expected " + condition + " at " + summary() + " "
                + read("document.body?.innerText?.slice(0,140)"));
    }

    private float[] button(String selector) throws Exception {
        String locator = "(()=>{const n=document.querySelector(" + JSONObject.quote(selector)
                + ");if(!n||n.disabled)return null;const r=n.getBoundingClientRect(),"
                + "x=r.left+r.width/2,y=r.top+r.height/2;"
                + "if(!r.width||!r.height||!n.contains(document.elementFromPoint(x,y)))return null;"
                + "return [x/innerWidth,y/innerHeight]})()";
        long end = SystemClock.uptimeMillis() + 15000;
        do {
            String raw = read(locator);
            if (!raw.equals("null")) {
                JSONArray point = new JSONArray(raw);
                float[] xy = {(float)point.getDouble(0), (float)point.getDouble(1)};
                runOnMainSync(() -> {
                    WebView web = game();
                    int[] screen = new int[2];
                    web.getLocationOnScreen(screen);
                    xy[0] = screen[0] + xy[0] * web.getWidth();
                    xy[1] = screen[1] + xy[1] * web.getHeight();
                });
                return xy;
            }
            SystemClock.sleep(170);
        } while (SystemClock.uptimeMillis() < end);
        throw new AssertionError("Control offscreen or covered " + selector + " at " + summary());
    }

    private void touch(float[] xy, int action, long down) {
        MotionEvent e = MotionEvent.obtain(down, SystemClock.uptimeMillis(), action, xy[0], xy[1], 0);
        e.setSource(InputDevice.SOURCE_TOUCHSCREEN);
        try { sendPointerSync(e); } finally { e.recycle(); }
    }

    private void press(String selector, String condition) throws Exception {
        float[] xy = button(selector);
        long down = SystemClock.uptimeMillis();
        touch(xy, MotionEvent.ACTION_DOWN, down);
        try {
            // Even a short artificial sleep after sendPointerSync can
            // turn a tap into a multi-tile hold on a software emulator.
            if (condition != null) until(condition);
        } finally {
            touch(xy, MotionEvent.ACTION_UP, down);
        }
        taps++;
    }

    private void tap(String selector) throws Exception { press(selector, null); }

    private void shot(String name) throws Exception {
        if (!capture) return;
        // JavaScript may have opened the next scene while Android is still
        // displaying the previous frame (particularly during a cold load).
        CountDownLatch drawn = new CountDownLatch(1);
        runOnMainSync(() -> {
            WebView web = game();
            if (web == null) { drawn.countDown(); return; }
            web.postVisualStateCallback(0, new WebView.VisualStateCallback() {
                @Override public void onComplete(long id) {
                    web.postOnAnimation(() -> web.postOnAnimation(drawn::countDown));
                }
            });
        });
        check(drawn.await(20, TimeUnit.SECONDS), "WebView did not draw " + name);
        SystemClock.sleep(350);
        File folder = new File(app.getExternalFilesDir(null), "playcheck");
        check(folder.isDirectory() || folder.mkdirs(), "Screenshot directory");
        Bitmap image = getUiAutomation().takeScreenshot();
        check(image != null, "Could not capture " + name);
        try (FileOutputStream out = new FileOutputStream(new File(folder, name + ".png"))) {
            check(image.compress(Bitmap.CompressFormat.PNG, 100, out), "Write screenshot " + name);
        } finally { image.recycle(); }
        report("SCREEN " + name);
    }

    private void launch() throws Exception {
        Context c = getTargetContext();
        check(Build.HARDWARE.startsWith("ranchu") || Build.HARDWARE.startsWith("goldfish"),
                "Use an isolated Android emulator");
        check(Settings.Global.getInt(c.getContentResolver(), Settings.Global.AIRPLANE_MODE_ON, 0) == 1,
                "Enable airplane mode");
        PackageInfo p = c.getPackageManager().getPackageInfo(c.getPackageName(), PackageManager.GET_PERMISSIONS);
        check(p.requestedPermissions == null || p.requestedPermissions.length == 0, "Unexpected permissions");
        check((p.applicationInfo.flags & ApplicationInfo.FLAG_DEBUGGABLE) == 0, "Expected the signed release");
        report("START " + mode + " Android " + Build.VERSION.RELEASE + " " + Build.SUPPORTED_ABIS[0]
                + " offline " + p.versionName);
        Intent intent = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        app = startActivitySync(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        check(app != null, "Activity missing");
        title(null);
        report("PROVIDER " + WebView.getCurrentWebViewPackage().versionName);
    }

    private void title(WebView previous) throws Exception {
        // terminate() can return before onRenderProcessGone. An evaluation
        // submitted to the departing renderer may never get a callback.
        // First wait for the replacement and the native loading cover.
        long end = SystemClock.uptimeMillis() + 60000;
        AtomicBoolean visible = new AtomicBoolean();
        do {
            runOnMainSync(() -> {
                WebView web = game();
                if (web == null || web == previous || !web.hasWindowFocus() || !web.isShown()) return;
                ViewGroup root = (ViewGroup)web.getParent();
                visible.set(root.getChildAt(root.getChildCount() - 1).getVisibility() != View.VISIBLE);
            });
            if (visible.get()) break;
            SystemClock.sleep(200);
        } while (SystemClock.uptimeMillis() < end);
        check(visible.get(), "The WebView is covered");
        until(TITLE);
        report("TITLE " + read("[document.title,innerWidth,innerHeight,"
                + "document.querySelector('[data-start=story] strong').innerText,"
                + "matchMedia('(any-pointer:coarse)').matches]"));
    }

    private void play() throws Exception {
        check(slot.matches("[1-3]"), "Use a slot from 1 to 3");
        launch();
        if (mode.equals("launch")) { shot("title"); return; }
        check(mode.matches("story|route|resume|recover"), "Unknown mode");
        String others = "[1,2,3].filter(n=>n!==" + slot + ").map(n=>localStorage.getItem('"
                + BASE + "'+(n===1?'':'.slot'+n)))";
        String unchanged = read(others);
        check(!unchanged.equals("null"), "Could not read the other records");
        playSlot();
        check(unchanged.equals(read(others)), "Another save slot changed");
        report("SLOT " + slot + " other records intact");
    }

    private String slotKey() {
        return BASE + (slot.equals("1") ? "" : ".slot" + slot);
    }

    private String saved() throws Exception {
        return read("JSON.parse(localStorage.getItem('" + slotKey() + "'))");
    }

    private void playSlot() throws Exception {
        String before = saved();
        if (mode.equals("story")) {
            check(yes("localStorage.getItem('" + slotKey() + "')===null"), "Needs an empty test slot");
            shot("title");
        } else {
            check(!before.equals("null"), "Missing test save");
        }
        enterStory(before);
        if (mode.equals("recover")) {
            restartRenderer();
            // A second loss after real interaction must recover separately.
            restartRenderer();
            return;
        }
        if (mode.equals("resume")) {
            shot("resumed");
            book();
            return;
        }
        if (yes("!!document.querySelector('#intro[open]')")) {
            for (int page = current().getInt("intro"); page < 3; page++) {
                shot(page == 0 ? "intro" : "intro-" + (page + 1));
                tap("#advance");
                until(ACTIVE + ".intro===" + (page + 1));
            }
            until("!document.querySelector('#intro[open]')");
            until(FIELD);
            SystemClock.sleep(900);
            report("GROVE " + summary());
            shot("grove");
        }
        campaign();
        book();
        rotate(true);
        shot("reward-wide");
        rotate(false);
        report("CAMPAIGN " + summary());
    }

    private void enterStory(String prior) throws Exception {
        if (yes("Number(localStorage.getItem('" + BASE + ".selected'))+1===" + slot)) {
            tap("[data-start=story]");
        } else {
            tap("#showRecords");
            String choice = "#recordsG[open] [data-record='" + slot + "']";
            tap(choice);
            until("!!document.querySelector(" + JSONObject.quote(choice + "[aria-pressed=true]") + ")");
            tap("#recordPlay");
        }
        until(FIELD);
        if (!prior.equals("null")) check(read(ACTIVE).equals(prior), "Saved data changed on resume");
        report((prior.equals("null") ? "STORY " : "RESUMED ") + summary());
    }

    private void restartRenderer() throws Exception {
        check(Build.VERSION.SDK_INT >= 29, "Renderer test requires Android 10 or newer");
        String prior = saved();
        AtomicReference<WebView> stopped = new AtomicReference<>();
        runOnMainSync(() -> {
            WebView web = game();
            WebViewRenderProcess process = web.getWebViewRenderProcess();
            if (process != null && process.terminate()) stopped.set(web);
        });
        check(stopped.get() != null, "No separate WebView renderer");
        report("RENDERER stopped by test");
        title(stopped.get());
        check(saved().equals(prior), "Lost record during renderer recovery");
        enterStory(prior);
        shot("recovered");
    }

    private void book() throws Exception {
        String before = saved();
        sendKeyDownUpSync(KeyEvent.KEYCODE_BACK);
        until("!!document.querySelector('#book[open]')");
        sendKeyDownUpSync(KeyEvent.KEYCODE_BACK);
        until("!document.querySelector('#book[open]')");
        check(before.equals(saved()), "START changed progress");
        report("BACK opened and closed START");
    }

    private void rotate(boolean wide) throws Exception {
        String before = saved();
        runOnMainSync(() -> app.setRequestedOrientation(wide ? ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE
                : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT));
        until(wide ? "innerWidth>innerHeight" : "innerWidth<innerHeight");
        SystemClock.sleep(700);
        button("[data-face=down]");
        button("#thumbAttack");
        check(before.equals(saved()), "Rotation changed progress");
        report("ROTATE " + read("[innerWidth,innerHeight]"));
    }

    private JSONObject current() throws Exception { return new JSONObject(read(ACTIVE)); }
    private int coordinate(String axis) throws Exception { return current().getJSONObject("p").getInt(axis); }
    private int x() throws Exception { return coordinate("x"); }
    private int y() throws Exception { return coordinate("y"); }
    private String scene() throws Exception { return current().getString("scene"); }

    private void go(String axis, int target) throws Exception {
        String area = scene();
        int prior = -1, stalled = 0;
        for (int n = 0; n < 30; n++) {
            JSONObject state = current();
            if (!state.getString("scene").equals(area)) return; // crossed the adjacent exit
            int here = state.getJSONObject("p").getInt(axis);
            if (here == target) {
                report("WALK " + axis + "=" + target + " " + summary());
                return;
            }
            // If the OS delivered a long press, take a step back.
            String dir = axis.equals("x") ? (here < target ? "right" : "left")
                    : (here < target ? "down" : "up");
            stalled = prior == here ? stalled + 1 : 0;
            check(stalled < 4, "Blocked on the way " + dir + " to " + target);
            prior = here;
            tap("[data-face=" + dir + "]");
            SystemClock.sleep(455);
        }
        throw new AssertionError("Could not reach " + target);
    }

    private void enter(String dir, String dest) throws Exception {
        for (int n = 0; n < 3 && !scene().equals(dest); n++) {
            tap("[data-face=" + dir + "]");
            SystemClock.sleep(700);
        }
        until(ACTIVE + ".scene==='" + dest + "'");
        until(FIELD);
        SystemClock.sleep(1200);
        report("ENTER " + summary());
    }

    // The grove, real staff gate, village and first enemy. The route can
    // resume from a test run that stopped after a checkpoint or APK update.
    private void campaign() throws Exception {
        if (scene().equals("witch")) {
            if (current().getJSONArray("owned").length() == 0) {
                go("x", 11);
                go("y", 8);
                tap("#inspect");
                until(ACTIVE + ".owned.includes('staff')");
                report("STAFF " + summary());
                shot("staff");
            }
            if (y() == 8) go("y", 9);
            if (x() < 12) go("x", 12);
            if (x() == 12) { tap("#thumbUse"); SystemClock.sleep(1200); }
            if (x() < 16) go("x", 16);
            if (!current().getJSONObject("expedition").optBoolean("bloom")) {
                shot("thorns");
                tap("#thumbUse");
                until(ACTIVE + ".expedition.bloom===true");
                report("THICKET open " + summary());
                shot("opened");
            }
            if (x() < 22) go("x", 22);
            enter("right", "hub");
        }
        if (scene().equals("hub")) {
            shot("village");
            if (y() == 8) go("y", 9);
            go("x", 12);
            if (y() < 14) go("y", 14);
            enter("down", "southwall");
        }
        check(scene().equals("southwall"), "Expected the south wall");
        if (y() < 4) go("y", 4);
        String won = ACTIVE + ".cleared.includes('orchard-lookout')";
        if (!yes(won)) {
            report("FIGHT " + summary());
            shot("fight");
            press("#thumbAttack", won);
            report("ATTACK " + summary());
        }
        if (!yes(ACTIVE + ".purse.gold>0")) {
            JSONArray drops = current().getJSONObject("purse").getJSONArray("drops");
            check(drops.length() > 0, "No reward");
            JSONObject d = drops.getJSONArray(0).getJSONObject(1);
            int col = d.getInt("x"), row = d.getInt("y");
            if (col != x()) go("x", col);
            if (row != y()) go("y", row);
        }
        until(ACTIVE + ".purse.gold>0");
        check(saved().equals(read(ACTIVE)), "Reward missing in saved record");
        report("GOLD " + summary());
        shot("first-gold");
    }

    @Override public void onStart() {
        Bundle result = new Bundle();
        try {
            play();
            result.putString(REPORT_KEY_STREAMRESULT, "\nPASS " + mode + " taps=" + taps);
            finish(Activity.RESULT_OK, result);
        } catch (Throwable error) {
            Log.e(TAG, "FAIL " + error, error);
            if (app != null) {
                try { report("STATE " + summary()); shot("failure"); }
                catch (Exception | AssertionError failure) { Log.w(TAG, "Could not capture the failure", failure); }
            }
            result.putString(REPORT_KEY_STREAMRESULT, "\nFAIL " + Log.getStackTraceString(error));
            finish(Activity.RESULT_CANCELED, result);
        }
    }
}
