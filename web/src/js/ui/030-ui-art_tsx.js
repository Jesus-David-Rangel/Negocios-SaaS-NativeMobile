  // src/ui/art.tsx
  var import_jsx_runtime10 = __toESM(require_jsx_runtime()), uri = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, swap = (svg, map) => svg.replace(/#b9f041|#e9f0de|#dbe4d2/gi, (c2) => map[c2.toLowerCase()] ?? c2), ART = {
    sale: uri(swap(money_received_default, { "#b9f041": "#3d6f0d", "#e9f0de": "#ffffff" })),
    wallet: uri(swap(wallet_default, { "#b9f041": "#ffffff", "#e9f0de": "#fff6c2", "#dbe4d2": "#ffeb80" })),
    growth: uri(swap(investing_default, { "#e9f0de": "#ffffff", "#dbe4d2": "#e8eeff" })),
    sample: uri(finance_default),
    register: uri(calculator_default),
    today: uri(receipt_default),
    search: uri(file_search_default),
    ledger: uri(payments_default),
    vault: uri(vault_default),
    month: uri(revenue_default)
  }, Art = ({ name }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("img", { src: ART[name], alt: "", draggable: !1, className: "size-full object-contain" });

