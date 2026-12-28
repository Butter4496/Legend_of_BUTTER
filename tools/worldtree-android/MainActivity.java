package io.github.butter4496.legendofbutter;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.Collections;

/** A single offline origin keeps the game's existing storage across APK updates. */
public final class MainActivity extends Activity {
    private static final String ROOT = "https://appassets.androidplatform.net/";
    private static final String PAGE = ROOT + "worldtree.html";
    private static final String SAVE_BROWSER = "io.github.butter4496.legendofbutter.SAVE_BROWSER";
    private static final String POLICY = "default-src 'none'; script-src 'self' 'unsafe-inline'; "
            + "style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; "
            + "connect-src 'self'; frame-src 'none'; base-uri 'none'; form-action 'none'";
    private static final int OPEN = 1, WRITE = 2, BROWSER = 3, MAX_RECORD = 256 * 1024;
    private FrameLayout surface;
    private LinearLayout cover, actions;
    private TextView status;
    private Button retry, browser;
    private boolean recovered, waitingForFocus;
    private WebView game;
    private ValueCallback<Uri[]> choosing;
    private byte[] exporting;
    private final Runnable startGame = () -> {
        if (!waitingForFocus || !hasWindowFocus()) return;
        waitingForFocus = false;
        openGame();
    };
    private final Runnable slowStart = () -> {
        if (game == null || cover.getVisibility() != View.VISIBLE) return;
        status.setText("게임 화면을 기다리고 있어요.\n계속 기다리거나 브라우저판을 저장할 수 있어요.");
        actions.setVisibility(View.VISIBLE);
    };

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        // Full-screen play, but no buttons underneath a camera cutout.
        surface = new FrameLayout(this);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        if (Build.VERSION.SDK_INT >= 28) {
            surface.setOnApplyWindowInsetsListener((view, insets) -> {
                android.view.DisplayCutout cutout = insets.getDisplayCutout();
                if (cutout == null) view.setPadding(0, 0, 0, 0);
                else view.setPadding(cutout.getSafeInsetLeft(), cutout.getSafeInsetTop(),
                        cutout.getSafeInsetRight(), cutout.getSafeInsetBottom());
                return insets;
            });
        }
        setContentView(surface);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        // Keep a visible first frame even when WebView is cold. The cover
        // leaves as soon as the menu can be drawn, without a fixed timer.
        cover = new LinearLayout(this);
        cover.setOrientation(LinearLayout.VERTICAL);
        cover.setGravity(Gravity.CENTER);
        cover.setBackgroundColor(0xff215344);
        cover.setClickable(true);
        status = new TextView(this);
        status.setGravity(Gravity.CENTER);
        status.setTextSize(16);
        status.setTextColor(0xffffefc8);
        int size = Math.round(104 * getResources().getDisplayMetrics().density);
        Drawable icon = getApplicationInfo().loadIcon(getPackageManager());
        icon.setBounds(0, 0, size, size);
        status.setCompoundDrawables(null, icon, null, null);
        status.setCompoundDrawablePadding(size / 6);
        retry = new Button(this);
        retry.setText("다시 열기");
        retry.setOnClickListener(button -> { disposeGame(); loadGame(false); });
        browser = new Button(this);
        browser.setText("브라우저판 저장");
        browser.setOnClickListener(button -> saveBrowserCopy());
        actions = new LinearLayout(this);
        actions.setGravity(Gravity.CENTER);
        actions.addView(retry);
        actions.addView(browser);
        cover.addView(status);
        cover.addView(actions);
        surface.addView(cover);
        // A launcher shortcut must also work with an absent or broken
        // WebView. It never accepts a destination from the caller.
        if (SAVE_BROWSER.equals(getIntent().getAction())) {
            status.setText("브라우저용 게임 파일을 저장해요.\n앱의 모험 기록은 포함되지 않아요.");
            retry.setText("앱에서 시작");
            if (state == null) saveBrowserCopy();
        } else loadGame(false);
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (SAVE_BROWSER.equals(intent.getAction())) saveBrowserCopy();
        else if (Intent.ACTION_MAIN.equals(intent.getAction()) && game == null
                && SAVE_BROWSER.equals(getIntent().getAction())) {
            setIntent(intent);
            loadGame(false);
        }
    }

    private void loadGame(boolean recovering) {
        if (isDestroyed() || isFinishing()) return;
        recovered = recovering;
        cover.setVisibility(View.VISIBLE);
        actions.setVisibility(View.GONE);
        retry.setText("다시 열기");
        status.setText(recovering ? "게임 화면을 다시 열고 있어요…" : "모험을 준비하고 있어요…");
        // Starting a cold provider on the first traversal can block delivery
        // of the initial focus event. Let Android draw the cover and finish
        // that event first. Defer background renderer restarts until visible.
        waitingForFocus = true;
        scheduleGame();
    }

    private void scheduleGame() {
        if (!waitingForFocus || !hasWindowFocus()) return;
        surface.removeCallbacks(startGame);
        surface.post(startGame);
    }

    private void openGame() {
        if (isDestroyed() || isFinishing() || game != null) return;
        try {
            game = new WebView(this);
        } catch (RuntimeException missingProvider) {
            showWebViewHelp();
            return;
        }
        game.setBackgroundColor(0xff215344);
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        // Keep WebView's normal compositor after a renderer restart. Forcing
        // a full software layer here can exhaust Chromium's tile budget.
        WebSettings settings = game.getSettings();
        settings.setBlockNetworkLoads(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        game.setWebViewClient(new LocalGame());
        game.setWebChromeClient(new Documents());
        game.addJavascriptInterface(new Backups(), "ButterFiles");
        surface.addView(game, 0);
        game.loadUrl(PAGE);
        // A slow provider must not keep the user on an inert splash screen.
        // Keep loading unless the user explicitly asks to retry.
        surface.postDelayed(slowStart, 20000);
    }

    private void showWebViewHelp() {
        disposeGame();
        status.setText("Android 시스템 WebView를 업데이트해 주세요.\n브라우저판은 인터넷 없이 저장할 수 있어요.");
        actions.setVisibility(View.VISIBLE);
        cover.setVisibility(View.VISIBLE);
    }

    private void disposeGame() {
        waitingForFocus = false;
        surface.removeCallbacks(startGame);
        surface.removeCallbacks(slowStart);
        if (game == null) return;
        WebView prior = game;
        game = null;
        surface.removeView(prior);
        prior.destroy();
    }

    private final class LocalGame extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !request.isForMainFrame() || !PAGE.equals(request.getUrl().toString());
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            String url = request.getUrl().toString();
            String file = null;
            if ("GET".equals(request.getMethod()) && url.startsWith(ROOT)) {
                if (!request.isForMainFrame()) file = PortableGame.resourcePath(url.substring(ROOT.length()));
                else if (PAGE.equals(url)) file = "worldtree.html";
            }
            if (file != null) {
                String mime = PortableGame.mime(file);
                try {
                    return new WebResourceResponse(mime, mime.startsWith("text/") ? "UTF-8" : null,
                            200, "OK", Collections.singletonMap("Content-Security-Policy", POLICY),
                            getAssets().open(file));
                } catch (IOException absent) { /* Never fall through to the network. */ }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                    new ByteArrayInputStream(new byte[0]));
        }

        @Override public void onPageFinished(WebView view, String url) {
            if (view != game || !PAGE.equals(url) || cover.getVisibility() != View.VISIBLE) return;
            view.evaluateJavascript("typeof window.butterBack==='function' && !!Array.prototype.findLast"
                    + " && !!Object.hasOwn && !!document.querySelector('#menuG[data-records-ready]')", ok -> {
                if (view != game) return;
                if (!"true".equals(ok)) { showWebViewHelp(); return; }
                view.postVisualStateCallback(1, new WebView.VisualStateCallback() {
                    @Override public void onComplete(long requestId) {
                        if (view == game) {
                            surface.removeCallbacks(slowStart);
                            cover.setVisibility(View.GONE);
                            enterFullScreen();
                        }
                    }
                });
            });
        }

        @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (view == game && request.isForMainFrame()) view.post(() -> {
                if (view == game) showWebViewHelp();
            });
        }

        // A killed renderer cannot be reused. Reopen the title once using
        // the same private storage, then offer an explicit retry on failure.
        @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view != game) return true;
            choosing = null;
            disposeGame();
            if (recovered) showWebViewHelp();
            else loadGame(true);
            return true;
        }
    }

    // Only the URI the player picks is granted. File contents pass through
    // the same size, migration and slot checks as in the web record shelf.
    private final class Documents extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                                   FileChooserParams params) {
            if (choosing != null || exporting != null || !PAGE.equals(view.getUrl())) {
                callback.onReceiveValue(null);
                return true;
            }
            choosing = callback;
            Intent open = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                            "application/json", "text/json", "text/plain", "application/octet-stream"});
            try {
                startActivityForResult(open, OPEN);
            } catch (ActivityNotFoundException missing) {
                choosing = null;
                callback.onReceiveValue(null);
                message("파일 선택 앱을 열 수 없어요.");
            }
            return true;
        }
    }

    private final class Backups {
        @JavascriptInterface public void save(String raw, String label) {
            if (raw == null || label == null || !label.matches("[123]|adventure")) return;
            byte[] bytes = raw.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(() -> {
                if (game == null || !PAGE.equals(game.getUrl()) || choosing != null || exporting != null) return;
                if (bytes.length == 0 || bytes.length > MAX_RECORD) {
                    message("기록 크기를 확인해 주세요.");
                    return;
                }
                Intent write = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE,
                                "Butter-G-" + label + "-" + LocalDate.now() + ".json");
                exporting = bytes;
                try {
                    startActivityForResult(write, WRITE);
                } catch (ActivityNotFoundException missing) {
                    exporting = null;
                    message("저장 위치를 선택할 수 없어요.");
                }
            });
        }
    }

    private void saveBrowserCopy() {
        if (choosing != null || exporting != null || !browser.isEnabled()) return;
        Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("text/html").putExtra(Intent.EXTRA_TITLE, "Butter-G.html");
        try {
            startActivityForResult(save, BROWSER);
        } catch (ActivityNotFoundException missing) {
            message("저장 위치를 선택할 수 없어요.");
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        boolean picked = uri != null && "content".equals(uri.getScheme());
        if (request == OPEN && choosing != null) {
            ValueCallback<Uri[]> callback = choosing;
            choosing = null;
            callback.onReceiveValue(picked ? new Uri[]{uri} : null);
        } else if (request == WRITE || request == BROWSER) {
            boolean portable = request == BROWSER;
            byte[] bytes = exporting;
            if (!portable) exporting = null;
            if (!picked) return;
            if (!portable && bytes == null) {
                message("앱이 다시 시작됐어요. 기록을 한 번 더 내보내 주세요.");
                return;
            }
            if (portable) {
                browser.setEnabled(false);
                browser.setText("저장 중…");
            }
            new Thread(() -> {
                try (OutputStream output = getContentResolver().openOutputStream(uri, "wt")) {
                    if (output == null) throw new IOException();
                    if (portable) PortableGame.write(getAssets()::open, output);
                    else output.write(bytes);
                } catch (IOException | RuntimeException failed) {
                    message("파일을 저장하지 못했어요. 저장 위치를 다시 골라 주세요.");
                    return;
                } finally {
                    if (portable) runOnUiThread(() -> {
                        browser.setEnabled(true);
                        browser.setText("브라우저판 저장");
                    });
                }
                if (portable) runOnUiThread(() -> {
                    status.setText("저장한 HTML을 브라우저에서 열어 주세요.\n앱에 있던 모험 기록은 옮겨지지 않아요.");
                    message("브라우저판을 저장했어요.");
                });
                else message("모험 기록을 파일로 저장했어요.");
            }, "DocumentWriter").start();
        }
    }

    private void message(String text) {
        runOnUiThread(() -> Toast.makeText(getApplicationContext(), text, Toast.LENGTH_SHORT).show());
    }

    private void back() {
        if (game == null) { finish(); return; }
        if (cover.getVisibility() == View.VISIBLE) { moveTaskToBack(true); return; }
        game.evaluateJavascript("window.butterBack && window.butterBack()", handled -> {
            if (!"true".equals(handled)) moveTaskToBack(true);
        });
    }

    @Override public void onBackPressed() { back(); }

    @Override public void onUserInteraction() {
        super.onUserInteraction();
        // A recovered page that the player actually used deserves its own
        // retry later. Never loop on a renderer that dies during startup.
        if (game != null && cover.getVisibility() == View.GONE) recovered = false;
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (!focused) return;
        scheduleGame();
        enterFullScreen();
    }

    private void enterFullScreen() {
        // The first immersive request can open Android's own confirmation
        // window. Do not take focus away while the cold WebView constructor
        // is blocking input dispatch. Wait for the title's visual callback.
        if (game == null || cover.getVisibility() != View.GONE || !hasWindowFocus()) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars != null) {
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
        }
    }

    @Override protected void onPause() {
        if (game != null) game.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (game != null) game.onResume();
    }

    @Override protected void onDestroy() {
        if (choosing != null) choosing.onReceiveValue(null);
        disposeGame();
        super.onDestroy();
    }
}
