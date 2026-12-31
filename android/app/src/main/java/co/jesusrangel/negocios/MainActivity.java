package co.jesusrangel.negocios;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;

/** Contenedor nativo mínimo: un WebView local, sin dependencias. */
public class MainActivity extends Activity {
    // No cambiar este origen: los datos guardados dependen de él.
    private static final String HOST = "negocios.local";
    private static final int PICK = 1, SAVE = 2;
    private WebView web;
    private volatile boolean ready;
    private ValueCallback<Uri[]> picker;
    private byte[] pending;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT < 31) web.setVisibility(View.INVISIBLE);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setTextZoom(100);
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0)
            WebView.setWebContentsDebuggingEnabled(true); // solo para las pruebas automáticas
        web.addJavascriptInterface(new Bridge(), "NegociosNative");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());

        final FrameLayout root = new FrameLayout(this);
        root.addView(web);
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(),
                        in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
                return in.consumeSystemWindowInsets();
            }
        });
        setContentView(root);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | 0x10);

        // Mantiene el splash del sistema hasta que la app está dibujada.
        root.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
            @Override
            public boolean onPreDraw() {
                if (Build.VERSION.SDK_INT >= 31 && !ready) return false;
                root.getViewTreeObserver().removeOnPreDrawListener(this);
                return true;
            }
        });
        web.postDelayed(new Runnable() { @Override public void run() { reveal(); } }, 4000);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    // En segundo plano el WebView deja de animar y pintar (ahorro de batería).
    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        ((FrameLayout) web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }

    private void reveal() {
        ready = true;
        web.setVisibility(View.VISIBLE);
        web.invalidate();
        ((View) web.getParent()).invalidate();
    }

    private void answer(boolean done) {
        web.evaluateJavascript("window.__nativeFile&&window.__nativeFile(" + done + ")", null);
    }

    @Override
    public void onBackPressed() {
        // Cierra primero la hoja o el diálogo abierto.
        web.evaluateJavascript("(function(){if(!document.querySelector('[role=dialog]'))return false;"
                + "(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return true})()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String handled) {
                        if (!"true".equals(handled)) moveTaskToBack(true);
                    }
                });
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == PICK && picker != null) {
            picker.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            picker = null;
        } else if (request == SAVE) {
            boolean done = false;
            if (result == RESULT_OK && data != null && pending != null) {
                try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                    out.write(pending);
                    done = true;
                } catch (IOException e) {
                    done = false;
                }
            }
            pending = null;
            answer(done);
        }
    }

    private class Bridge {
        @JavascriptInterface
        public void ready() {
            runOnUiThread(new Runnable() { @Override public void run() { reveal(); } });
        }

        @JavascriptInterface
        public void file(final String name, final String mime, final String base64, final String mode) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
                        byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
                        if ("share".equals(mode)) share(safe, mime, bytes);
                        else save(safe, mime, bytes);
                    } catch (Exception e) {
                        answer(false);
                    }
                }
            });
        }
    }

    private void save(String name, String mime, byte[] bytes) {
        pending = bytes;
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType(mime.split(";")[0]).putExtra(Intent.EXTRA_TITLE, name);
        startActivityForResult(intent, SAVE);
    }

    private void share(String name, String mime, byte[] bytes) throws IOException {
        File dir = new File(getCacheDir(), "share");
        dir.mkdirs();
        try (FileOutputStream out = new FileOutputStream(new File(dir, name))) {
            out.write(bytes);
        }
        Uri uri = Uri.parse("content://" + getPackageName() + ".files/" + name);
        Intent send = new Intent(Intent.ACTION_SEND).setType(mime.split(";")[0])
                .putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        send.setClipData(ClipData.newRawUri(name, uri));
        startActivity(Intent.createChooser(send, "Compartir"));
        answer(true);
    }

    private class Client extends WebViewClient {
        // API 26+: sin esto, la caída del proceso web cierra la aplicación.
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }

        private String mime(String path) {
            if (path.endsWith(".js")) return "text/javascript";
            if (path.endsWith(".css")) return "text/css";
            if (path.endsWith(".woff2")) return "font/woff2";
            return "text/html";
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!HOST.equals(url.getHost())) return null;
            String path = url.getPath() == null ? "" : url.getPath().substring(1);
            try {
                // AssetManager no permite salir de la carpeta de recursos.
                return new WebResourceResponse(mime(path), "utf-8", getAssets().open(path));
            } catch (IOException e) {
                // Cae a la respuesta vacía.
            }
            return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
        }

        // API 24+: sin @Override para compilar también con SDK antiguos.
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !HOST.equals(request.getUrl().getHost());
        }
    }

    private class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (picker != null) picker.onReceiveValue(null);
            picker = callback;
            Intent intent = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            startActivityForResult(intent, PICK);
            return true;
        }
    }
}
