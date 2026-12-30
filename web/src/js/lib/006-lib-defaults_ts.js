  // src/lib/defaults.ts
  var METHODS = [
    { id: "efectivo", name: "Efectivo", icon: "banknote", color: "#4F8A10" },
    { id: "nequi", name: "Nequi", icon: "smartphone", color: "#2F6FD6" },
    { id: "daviplata", name: "Daviplata", icon: "wallet", color: "#D9542E" },
    { id: "tarjeta", name: "Tarjeta", icon: "credit-card", color: "#8A4FC7" },
    { id: "transferencia", name: "Transferencia", icon: "landmark", color: "#B07A00" }
  ], CATEGORIES = [
    { id: "ventas", type: "in", name: "Ventas", icon: "store" },
    { id: "recargas", type: "in", name: "Recargas", icon: "smartphone" },
    { id: "domicilios", type: "in", name: "Domicilios", icon: "bike" },
    { id: "fiado", type: "in", name: "Abono de fiado", icon: "notebook" },
    { id: "otros-in", type: "in", name: "Otros ingresos", icon: "coins" },
    { id: "surtido", type: "out", name: "Surtido", icon: "package" },
    { id: "proveedores", type: "out", name: "Proveedores", icon: "truck" },
    { id: "arriendo", type: "out", name: "Arriendo", icon: "house" },
    { id: "servicios", type: "out", name: "Servicios", icon: "zap" },
    { id: "nomina", type: "out", name: "Ayudante", icon: "users" },
    { id: "transporte", type: "out", name: "Transporte", icon: "car" },
    { id: "otros-out", type: "out", name: "Otros gastos", icon: "receipt" }
  ], PREFS = { sound: !0, haptics: !0, reduceMotion: !1, hideAmounts: !1, glass: 40, autoLockMin: 5 }, AVATARS = ["marta", "julian", "rosa", "andres", "camila", "pedro", "luz", "santiago"];

  var nzPAY = METHODS.filter((m) => ["efectivo", "transferencia", "tarjeta"].includes(m.id));

