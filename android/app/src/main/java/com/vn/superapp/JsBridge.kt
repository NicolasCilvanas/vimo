class JsBridge(val ctx: Context) {
  @JavascriptInterface
  fun toast(msg: String) {
    Toast.makeText(ctx, msg, Toast.LENGTH_SHORT).show()
  }
}
