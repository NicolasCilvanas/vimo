// =========================
// FILE: ios/ViewController.swift（完整版）
 // =========================
import UIKit
import WebKit

class ViewController: UIViewController, WKScriptMessageHandler {

  override func viewDidLoad() {
    super.viewDidLoad()

    let config = WKWebViewConfiguration()
    config.userContentController.add(self, name: "toast")

    let webView = WKWebView(frame: view.bounds, configuration: config)
    view.addSubview(webView)

    if let url = Bundle.main.url(forResource: "index", withExtension: "html") {
      webView.loadFileURL(url, allowingReadAccessTo: url)
    }
  }

  func userContentController(_ userContentController: WKUserContentController,
                             didReceive message: WKScriptMessage) {
    print(message.body)
  }
}
