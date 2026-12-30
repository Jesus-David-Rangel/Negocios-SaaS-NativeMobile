  // src/negocios.tsx
  var { nzSales, nzCredits, nzFinance, nzDue, nzh, NZR } = (() => {
  var NZR = __toESM(require_react()), nzh = NZR.createElement, US = NZR.useState;
  var nzL = (d, k) => d[k] || [], nowT = () => new Date().toTimeString().slice(0, 5);
  var nzCache = new WeakMap(), accounts = (d) => {
    let m = nzCache.get(d);
    if (m) return m;
    nzCache.set(d, m = new Map());
    let at = (id) => m.get(id) || m.set(id, { due: 0, paid: !1 }).get(id);
    for (let s of d.sales || []) !s.voided && s.clientId && (at(s.clientId).due += s.total);
    for (let t of d.tx) t.clientId && (at(t.clientId).paid = !0, t.type === "in" && (at(t.clientId).due -= t.amount));
    return m;
  };
  var balance = (d, id) => accounts(d).get(id)?.due || 0;
  var stockMove = (d, items, sign) => nzL(d, "products").map((p) => { let q = items.filter((i) => i.pid === p.id).reduce((a, i) => a + i.qty, 0); return q && p.stock != null ? { ...p, stock: Math.max(0, p.stock + sign * q) } : p; });
  // Un solo update() = una sola escritura: venta, caja e inventario cambian juntos.
  function addSale(s) { update((d) => ({ sales: [...nzL(d, "sales"), s], products: stockMove(d, s.items, -1), tx: s.method === "fiado" || !s.total ? d.tx : [...d.tx, { id: uid(), saleId: s.id, type: "in", cat: "ventas", amount: s.total, method: s.method, date: s.date, time: s.time, note: "Venta #" + s.n, userId: s.userId, createdAt: s.createdAt }] })); }
  function voidSale(s) {
    let d = getData();
    if (s.method === "fiado" && balance(d, s.clientId) < s.total) return toast("No se puede anular: ya tiene abonos", { icon: "alert" });
    update((d) => ({ sales: d.sales.map((x) => x.id === s.id ? { ...x, voided: !0 } : x), products: stockMove(d, s.items, 1), tx: d.tx.filter((t) => t.saleId !== s.id) })); toast("Venta anulada");
  }
  var mkSale = (user, o) => ({ id: uid(), n: nzL(getData(), "sales").length + 1, date: isoDate(), time: nowT(), createdAt: Date.now(), userId: user.id, items: [], discount: 0, ...o });
  var digits = (v) => Number(v.replace(/\D/g, "").slice(0, 9)) || 0;
  var Inp = (label, value, set, extra) => nzh(Field, { label }, nzh("input", { className: "field", "aria-label": label, value, onChange: (e) => set(e.target.value), ...extra }));
  var Head = (title, sub) => nzh("div", { className: "safe-t pb-3" }, nzh("h1", { className: "font-display text-[30px] font-semibold leading-tight" }, title), sub && nzh("p", { className: "text-[14px] text-ink-2" }, sub));
  var Row = (key, title, sub, right, onClick) => nzh("button", { key, type: "button", onClick, className: "press nrow" }, nzh("span", { className: "min-w-0 flex-1" }, nzh("b", null, title), nzh("small", null, sub)), nzh("span", { className: "num font-semibold" }, right));
  var Empty = (art, title, text, action) => nzh(EmptyState, { art: nzh(Art, { name: art }), title, text, action });
  var Btn = (label, onClick, props) => nzh(Button, { onClick, className: "w-full mt-3", ...props }, label);

