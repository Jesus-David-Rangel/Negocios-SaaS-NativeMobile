  // src/screens/Movements.tsx
  var import_react35 = __toESM(require_react());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime()), toggle = (list, v2) => list.includes(v2) ? list.filter((x3) => x3 !== v2) : [...list, v2];
  function Movements({ user, onOpenTx, onRegister }) {
    let data2 = useData(), owner = user.role === "owner", hidden = data2.prefs.hideAmounts, [q2, setQ] = (0, import_react35.useState)(""), [type, setType] = (0, import_react35.useState)("all"), [chosen, setRange] = (0, import_react35.useState)("week"), range = owner ? chosen : "today", [from, setFrom] = (0, import_react35.useState)(addDays(isoDate(), -30)), [to, setTo] = (0, import_react35.useState)(isoDate()), [cats, setCats] = (0, import_react35.useState)([]), [methods, setMethods] = (0, import_react35.useState)([]), [who, setWho] = (0, import_react35.useState)([]), [sheet, setSheet] = (0, import_react35.useState)(!1), [limit, setLimit] = (0, import_react35.useState)(40), badRange = !from || !to || from > to, list = (0, import_react35.useMemo)(() => {
      let today = isoDate(), [a2, b2] = range === "today" ? [today, today] : range === "week" ? [addDays(today, -6), today] : range === "month" ? [today.slice(0, 8) + "01", today] : range === "custom" ? [from, to] : ["", "9999"], needle = norm(q2.trim()), digits = q2.replace(/[.\s$]/g, "");
      return sorted(data2.tx.filter((t2) => t2.date >= a2 && t2.date <= b2 && (type === "all" || t2.type === type) && (!cats.length || cats.includes(t2.cat)) && (!methods.length || methods.includes(t2.method)) && (!who.length || who.includes(t2.userId)) && (!needle || norm(`${t2.note} ${catOf(data2.categories, t2.cat, t2.type).name} ${methodOf(t2.method).name}`).includes(needle) || /^\d+$/.test(digits) && String(t2.amount).includes(digits))));
    }, [data2.tx, data2.categories, q2, type, range, from, to, cats, methods, who]);
    (0, import_react35.useEffect)(() => setLimit(40), [q2, type, range, from, to, cats, methods, who]);
    let sum = totals(list), active = cats.length + methods.length + who.length + (range === "custom" ? 1 : 0), clear = () => {
      setQ(""), setType("all"), setRange("all"), setCats([]), setMethods([]), setWho([]);
    }, groups = [];
    for (let t2 of list.slice(0, limit))
      groups.at(-1)?.[0] !== t2.date && groups.push([t2.date, []]), groups.at(-1)[1].push(t2);
    let dayNet = (d2) => totals(list.filter((t2) => t2.date === d2)).net;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "px-5 pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("header", { className: "safe-t pb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h1", { className: "py-2 font-display text-[30px] font-semibold tracking-tight", children: "Movimientos" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "relative min-w-0 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon2, { name: "search", size: 18, className: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { className: "field !h-11 !rounded-full !pl-11 !pr-10", type: "search", "aria-label": "Buscar movimientos", placeholder: "Nota, categor\xEDa o valor", value: q2, onChange: (e) => setQ(e.target.value) }),
            q2 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", "aria-label": "Borrar b\xFAsqueda", onClick: () => setQ(""), className: "press absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-mist", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon2, { name: "x", size: 14 }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconButton, { icon: "filter", label: `Filtros${active ? `, ${active} activos` : ""}`, active: active > 0, onClick: () => setSheet(!0) }),
            active > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "num pointer-events-none absolute -right-1 -top-1 grid size-5 place-items-center rounded-full border border-ink/30 bg-lime text-[11px] font-bold", children: active })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Segmented, { label: "Tipo", value: type, onChange: setType, options: [{ value: "all", label: "Todos" }, { value: "in", label: "Ingresos" }, { value: "out", label: "Egresos" }] }),
      owner ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "scroll -mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5 py-1", children: [
        [["today", "Hoy"], ["week", "7 d\xEDas"], ["month", "Este mes"], ["all", "Todo"]].map(([v2, l2]) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chip, { on: range === v2, onClick: () => setRange(v2), children: l2 }, v2)),
        range === "custom" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chip, { on: !0, icon: "calendar", onClick: () => setSheet(!0), children: "Entre fechas" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "mt-3 flex items-center gap-2 text-[13px] text-ink-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon2, { name: "lock", size: 14 }),
        "Como cajero ves los movimientos de hoy."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "mt-3 grid grid-cols-3 rounded-[24px] border border-ink/12 bg-white py-3 text-center shadow-e1", children: [["Entr\xF3", sum.inc, "text-leaf"], ["Sali\xF3", sum.out, "text-blue"], ["Queda", sum.net, "text-ink"]].map(([n, v2, c2], i3) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: `min-w-0 px-1 ${i3 ? "border-l border-ink/10" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-[12px] text-ink-3", children: n }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: `num truncate font-display font-semibold ${Math.abs(v2) >= 1e7 ? "text-[13px]" : "text-[15.5px]"} ${c2}`, children: hidden ? "\u2022\u2022\u2022\u2022" : cop(v2) })
      ] }, n)) }),
      list.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        groups.map(([d2, items]) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { "aria-label": dayLabel(d2), children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "sticky top-0 z-10 -mx-5 flex items-center justify-between bg-paper/95 px-6 pb-2 pt-4 backdrop-blur", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { className: "text-[13.5px] font-bold", children: dayLabel(d2) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "num text-[13px] text-ink-3", children: hidden ? "\u2022\u2022\u2022\u2022" : cop(dayNet(d2)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "space-y-2.5", children: items.map((t2) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TxRow, { tx: t2, cats: data2.categories, hidden, onClick: () => onOpenTx(t2) }, t2.id)) })
        ] }, d2)),
        list.length > limit && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "mt-4 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Button, { variant: "outline", size: "md", onClick: () => setLimit(limit + 40), children: [
          "Ver m\xE1s (",
          list.length - limit,
          ")"
        ] }) })
      ] }) : data2.tx.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(EmptyState, { art: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Art, { name: "search" }), title: "Sin resultados", text: "Ning\xFAn movimiento coincide. Prueba otro periodo o quita filtros.", action: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { variant: "outline", size: "md", icon: "reset", onClick: clear, children: "Quitar filtros" }) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(EmptyState, { art: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Art, { name: "ledger" }), title: "El cuaderno est\xE1 en blanco", text: "Cada venta y cada gasto que anotes quedar\xE1 aqu\xED, ordenado por d\xEDa.", action: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "md", icon: "plus", onClick: onRegister, children: "Anotar movimiento" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
        Sheet,
        {
          open: sheet,
          onClose: () => setSheet(!1),
          title: "Filtros",
          footer: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex gap-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { variant: "soft", onClick: clear, children: "Limpiar" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Button, { className: "flex-1", disabled: range === "custom" && badRange, onClick: () => setSheet(!1), children: [
              "Ver ",
              list.length,
              " ",
              list.length === 1 ? "resultado" : "resultados"
            ] })
          ] }),
          children: [
            owner && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("fieldset", { className: "m-0 border-0 p-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("legend", { className: "mb-2 text-[14px] font-bold", children: "Entre fechas" }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "grid grid-cols-2 gap-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "min-w-0 text-[12.5px] text-ink-3", children: [
                  "Desde",
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { type: "date", className: "field mt-1 !px-3", "aria-invalid": range === "custom" && badRange, value: from, max: isoDate(), onChange: (e) => {
                    setFrom(e.target.value), setRange("custom");
                  } })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "min-w-0 text-[12.5px] text-ink-3", children: [
                  "Hasta",
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { type: "date", className: "field mt-1 !px-3", "aria-invalid": range === "custom" && badRange, value: to, max: isoDate(), onChange: (e) => {
                    setTo(e.target.value), setRange("custom");
                  } })
                ] })
              ] }),
              range === "custom" && badRange && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { role: "alert", className: "mt-2 text-[12.5px] font-semibold text-danger", children: 'La fecha "Desde" debe ser anterior o igual a "Hasta".' })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "mb-2 mt-5 text-[14px] font-bold", children: "Categor\xEDas" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "flex flex-wrap gap-2", children: data2.categories.filter((c2) => type === "all" || c2.type === type).map((c2) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chip, { icon: c2.icon, on: cats.includes(c2.id), onClick: () => setCats(toggle(cats, c2.id)), children: c2.name }, c2.id)) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "mb-2 mt-5 text-[14px] font-bold", children: "Medio de pago" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "flex flex-wrap gap-2", children: nzPAY.map((m2) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chip, { icon: m2.icon, on: methods.includes(m2.id), onClick: () => setMethods(toggle(methods, m2.id)), children: m2.name }, m2.id)) }),
            data2.users.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "mb-2 mt-5 text-[14px] font-bold", children: "Anotado por" }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "flex flex-wrap gap-2", children: data2.users.map((u2) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chip, { icon: "user", on: who.includes(u2.id), onClick: () => setWho(toggle(who, u2.id)), children: u2.name }, u2.id)) })
            ] })
          ]
        }
      )
    ] });
  }

