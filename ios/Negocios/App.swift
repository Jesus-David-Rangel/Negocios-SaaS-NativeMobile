import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        window = UIWindow(frame: UIScreen.main.bounds)
        window?.rootViewController = WebViewController()
        window?.overrideUserInterfaceStyle = .light
        window?.makeKeyAndVisible()
        return true
    }
}

/// Contenedor nativo mínimo: un WKWebView local, sin dependencias.
final class WebViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {
    private var web: WKWebView!
    private var cover: UIView?
    private let haptic = UIImpactFeedbackGenerator(style: .light)

    override var preferredStatusBarStyle: UIStatusBarStyle { .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        let bridge = """
        window.NegociosNative = {
          ready: () => webkit.messageHandlers.native.postMessage({type: "ready"}),
          file: (name, mime, data, mode) => webkit.messageHandlers.native.postMessage({type: "file", name, data})
        };
        if (!navigator.vibrate) navigator.vibrate = () => (webkit.messageHandlers.native.postMessage({type: "haptic"}), true);
        """
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.userContentController.addUserScript(WKUserScript(source: bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.add(self, name: "native")

        view.backgroundColor = UIColor(red: 243 / 255, green: 247 / 255, blue: 236 / 255, alpha: 1)
        web = WKWebView(frame: view.bounds, configuration: config)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        view.addSubview(web)

        // La misma pantalla de arranque permanece hasta que la app está dibujada: un solo splash.
        if let launch = UIStoryboard(name: "LaunchScreen", bundle: nil).instantiateInitialViewController()?.view {
            launch.frame = view.bounds
            launch.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            view.addSubview(launch)
            cover = launch
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 4) { [weak self] in self?.reveal() }

        guard let page = Bundle.main.url(forResource: "index", withExtension: "html") else { return }
        web.loadFileURL(page, allowingReadAccessTo: page)
    }

    private func reveal() {
        guard let launch = cover else { return }
        cover = nil
        UIView.animate(withDuration: 0.18, animations: { launch.alpha = 0 }) { _ in launch.removeFromSuperview() }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
        switch type {
        case "ready": reveal()
        case "haptic": haptic.impactOccurred()
        case "file": share(body)
        default: break
        }
    }

    /// Guardar y compartir usan la hoja del sistema (incluye "Guardar en Archivos").
    private func share(_ body: [String: Any]) {
        guard let name = body["name"] as? String, let text = body["data"] as? String,
              let data = Data(base64Encoded: text) else { return answer(false) }
        let url = FileManager.default.temporaryDirectory.appendingPathComponent((name as NSString).lastPathComponent)
        do { try data.write(to: url, options: .atomic) } catch { return answer(false) }
        let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        sheet.completionWithItemsHandler = { [weak self] _, done, _, _ in self?.answer(done) }
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.maxY - 40, width: 1, height: 1)
        present(sheet, animated: true)
    }

    private func answer(_ done: Bool) {
        web.evaluateJavaScript("window.__nativeFile&&window.__nativeFile(\(done))")
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url?.isFileURL == true ? .allow : .cancel)
    }
}
