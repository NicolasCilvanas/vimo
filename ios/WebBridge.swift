// =========================
// FILE: ios/WebBridge.swift
// =========================
import Foundation
import WebKit

class WebBridge: NSObject, WKScriptMessageHandler {

  func userContentController(_ userContentController: WKUserContentController,
                             didReceive message: WKScriptMessage) {
    if message.name == "toast" {
      print("Toast:", message.body)
    }
  }
}
