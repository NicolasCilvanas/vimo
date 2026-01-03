// =========================
// FILE: web/assets/js/api.js
// =========================
const API = {
  getUser() {
    return {
      id: 1,
      name: "Guest",
      city: "Hà Nội"
    };
  },

  getOrders() {
    return [
      { id: 10001, type: "外卖", status: "已完成" },
      { id: 10002, type: "超市", status: "配送中" },
      { id: 10003, type: "快递", status: "待取件" }
    ];
  }
};
