// =========================
// FILE: web/assets/js/bridge.js
// =========================
window.NativeBridge = {
  toast: function (msg) {
    if (window.Native && Native.toast) {
      Native.toast(msg);
    } else {
      alert(msg);
    }
  }
};
