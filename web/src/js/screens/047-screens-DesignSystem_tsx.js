  // src/screens/DesignSystem.tsx
  var import_react38 = __toESM(require_react());
  var import_jsx_runtime18 = __toESM(require_jsx_runtime()), COLORS = [
    ["Tinta", "#101d18"],
    ["Noche", "#0f1b30"],
    ["Lima", "#b9f041"],
    ["Sol", "#ffe01f"],
    ["Papel", "#f3f7ec"],
    ["Niebla", "#e9f0de"],
    ["Ingreso", "#5e9e12"],
    ["Egreso", "#3a63c8"],
    ["Error", "#b4301a"]
  ];
  function DesignSystem({ open: open2, onClose }) {
    let [on, setOn] = (0, import_react38.useState)(!0), [seg, setSeg] = (0, import_react38.useState)("a"), H3 = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h3", { className: "mb-3 mt-6 font-display text-[18px] font-semibold first:mt-0", children });
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(Sheet, { open: open2, onClose, title: "Sistema de dise\xF1o", full: !0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Color" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "grid grid-cols-3 gap-2", children: COLORS.map(([n, c2]) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "rounded-2xl border border-ink/12 bg-white p-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "h-12 rounded-xl border border-ink/15", style: { background: c2 } }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-1.5 text-[12.5px] font-semibold", children: n }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "num text-[11.5px] text-ink-3", children: c2 })
      ] }, n)) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Tipograf\xEDa" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "rounded-[24px] border border-ink/12 bg-white p-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "num font-display text-[44px] font-semibold leading-none", children: "$ 184.500" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-1 text-[12px] text-ink-3", children: "Gabarito 600, cifra principal, 44" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-4 font-display text-[30px] font-semibold leading-tight", children: "Movimientos" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "text-[12px] text-ink-3", children: "Gabarito 600, t\xEDtulo, 30" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-4 font-display text-[21px] font-semibold", children: "Tu semana" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "text-[12px] text-ink-3", children: "Gabarito 600, secci\xF3n, 21" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mt-4 text-[15px]", children: "Anota la primera venta del d\xEDa." }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "text-[12px] text-ink-3", children: "Reddit Sans 400, texto, 15" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Espacio, radios y sombras" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mb-3 text-[13.5px] text-ink-2", children: "Base de 4 px. Margen de pantalla 20, entre tarjetas 10, entre secciones 28." }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "grid grid-cols-3 gap-3 text-center text-[11.5px] text-ink-3", children: [["Campo 16", 16, "shadow-e1"], ["Fila 20", 20, "shadow-e2"], ["Tarjeta 28", 28, "shadow-e3"]].map(([n, r, s2]) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: `grid h-20 place-items-center border border-ink/15 bg-white ${s2}`, style: { borderRadius: r }, children: n }, n)) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Botones y estados" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "mb-3 text-[13px] text-ink-3", children: "Pasa el cursor, mant\xE9n pulsado o usa la tecla Tab para ver hover, pressed y focus." }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex flex-wrap gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", children: "Principal" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", variant: "night", children: "Oscuro" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", variant: "outline", children: "Contorno" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", variant: "soft", children: "Suave" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", variant: "danger", children: "Borrar" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", disabled: !0, children: "Desactivado" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", loading: !0, children: "Cargando" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Button, { size: "md", success: !0, children: "Guardado" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Controles" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Segmented, { label: "Ejemplo", value: seg, onChange: setSeg, options: [{ value: "a", label: "Hoy" }, { value: "b", label: "7 d\xEDas" }, { value: "c", label: "Mes" }] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Chip, { on, icon: "check", onClick: () => setOn(!on), children: "Filtro" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Switch, { label: "Ejemplo", on, onChange: setOn })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("input", { className: "field", placeholder: "Campo de texto", "aria-label": "Campo de ejemplo" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("input", { className: "field", "aria-invalid": "true", "aria-label": "Campo con error", defaultValue: "Valor no v\xE1lido" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(H3, { children: "Iconograf\xEDa" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex flex-wrap gap-2", children: ["store", "package", "truck", "smartphone", "bike", "zap", "notebook", "receipt", "wallet", "chart"].map((i3) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "grid size-11 place-items-center rounded-2xl border border-ink/12 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon2, { name: i3 }) }, i3)) })
    ] });
  }

