  // src/ui/shared.tsx
  var import_jsx_runtime13 = __toESM(require_jsx_runtime()), catOf = (cats, id3, type) => cats.find((c2) => c2.id === id3) ?? { id: id3, type, name: "Sin categor\xEDa", icon: "tag" }, methodOf = (id3) => METHODS.find((m2) => m2.id === id3) ?? METHODS[0];
  function TxRow({ tx, cats, hidden, onClick }) {
    let c2 = catOf(cats, tx.cat, tx.type);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
      "button",
      {
        type: "button",
        onClick: () => {
          fx("tap"), onClick();
        },
        className: "press flex w-full items-center gap-3 rounded-[20px] border border-ink/8 bg-white p-2.5 pr-4 text-left shadow-e1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: `grid size-12 shrink-0 place-items-center rounded-2xl border border-ink/8 ${tx.type === "in" ? "bg-[#e4f8bd] text-leaf" : "bg-[#e3e9fb] text-blue"}`, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon2, { name: c2.icon, size: 21 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "block truncate text-[15px] font-semibold", children: c2.name }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "block truncate text-[12.5px] text-ink-3", children: [
              time12(tx.time),
              ", ",
              tx.note || methodOf(tx.method).name
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: `num shrink-0 font-display text-[16px] font-semibold ${tx.type === "in" ? "text-leaf" : "text-blue"}`, children: hidden ? "\u2022\u2022\u2022\u2022" : signed(tx.amount, tx.type) })
        ]
      }
    );
  }
  function SectionTitle({ children, action }) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "mb-3 mt-7 flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "font-display text-[21px] font-semibold tracking-tight", children }),
      action
    ] });
  }
  var Card = ({ children, className = "", ...p2 }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: `rounded-[28px] border border-ink/10 bg-white p-5 shadow-e1 ${className}`, ...p2, children });
  function RankBars({ rows, hidden, color: color2 }) {
    let total = rows.reduce((a2, r) => a2 + r.value, 0), max = Math.max(...rows.map((r) => r.value), 1);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ul", { className: "m-0 list-none space-y-3.5 p-0", children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "mb-1.5 flex items-center gap-2 text-[13.5px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon2, { name: r.icon, size: 16, className: "text-ink-3" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "min-w-0 flex-1 truncate font-semibold", children: r.name }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "num text-ink-3", children: [
          Math.round(r.value / total * 100),
          "%"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "num w-[92px] text-right font-semibold", children: hidden ? "\u2022\u2022\u2022\u2022" : cop(r.value) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "h-2 rounded-full bg-mist", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "h-full rounded-full transition-[width] duration-500", style: { width: `${Math.max(3, r.value / max * 100)}%`, background: r.color ?? color2 } }) })
    ] }, r.id)) });
  }

