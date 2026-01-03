class WebAppBridge(private val context: Context) {

    @JavascriptInterface
    fun getLocation(): String {
        return "Hà Nội"
    }

    @JavascriptInterface
    fun toast(msg: String) {
        Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
    }
}
