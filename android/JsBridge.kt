// =========================
// FILE: android/JsBridge.kt
// =========================
package com.vn.superapp

import android.content.Context
import android.webkit.JavascriptInterface
import android.widget.Toast

class JsBridge(private val context: Context) {

  @JavascriptInterface
  fun toast(message: String) {
    Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
  }

  @JavascriptInterface
  fun getCity(): String {
    return "Hà Nội"
  }
}
