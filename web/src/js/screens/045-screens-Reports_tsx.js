  // src/screens/Reports.tsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  async function exportCsv(data2, rows = data2.tx, name = "movimientos") {
    let esc = (v2) => `"${(/^[=+\-@\t\r]/.test(v2) ? `'${v2}` : v2).replace(/"/g, '""')}"`, lines = [["Fecha", "Hora", "Tipo", "Categor\xEDa", "Medio de pago", "Valor (COP)", "Nota", "Anotado por"].join(";")];
    for (let t2 of sorted(rows)) lines.push([t2.date, t2.time, t2.type === "in" ? "Ingreso" : "Egreso", esc(catOf(data2.categories, t2.cat, t2.type).name), methodOf(t2.method).name, t2.amount, esc(t2.note), esc(data2.users.find((u2) => u2.id === t2.userId)?.name ?? "")].join(";"));
    let r = await saveFile(`mostrador-${name}.csv`, "\uFEFF" + lines.join(`\r
`), "text/csv;charset=utf-8");
    r === "saved" ? (fx("success"), toast("Archivo CSV generado", { icon: "download" })) : r === "unavailable" && (fx("error"), toast("Esta vista no permite descargar archivos", { icon: "alert" }));
  }
  function Reports({ user }) {
    let data2 = useData(), hidden = data2.prefs.hideAmounts, nowYM = isoDate().slice(0, 7), [ym, setYm] = (0, import_react37.useState)(nowYM), [series, setSeries] = (0, import_react37.useState)("in"), [sel, setSel] = (0, import_react37.useState)(null), [busy, setBusy] = (0, import_react37.useState)(!1), [pdf, setPdf] = (0, import_react37.useState)(!1);
    if ((0, import_react37.useEffect)(() => setSel(null), [ym, series]), user.role !== "owner") return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "px-5 pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("header", { className: "safe-t", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { className: "py-2 font-display text-[30px] font-semibold", children: "Informes" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(EmptyState, { art: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Art, { name: "vault" }), title: "Solo para el due\xF1o", text: "Los totales del mes est\xE1n protegidos. Pide que entren con el PIN del due\xF1o." })
    ] });
    let [y2, m2] = ym.split("-").map(Number), shift = (n) => {
      let d2 = new Date(y2, m2 - 1 + n, 1);
      setYm(isoDate(d2).slice(0, 7));
    }, rows = data2.tx.filter((t2) => t2.date.startsWith(ym)), sum = totals(rows), days = new Date(y2, m2, 0).getDate(), current2 = ym === nowYM, cut = current2 ? Number(isoDate().slice(8)) : 31, prevYM = isoDate(new Date(y2, m2 - 2, 1)).slice(0, 7), prev = totals(data2.tx.filter((t2) => t2.date.startsWith(prevYM) && Number(t2.date.slice(8)) <= cut)), delta = prev.inc ? Math.round((sum.inc - prev.inc) / prev.inc * 100) : null, daily = Array.from({ length: days }, (_2, i3) => rows.filter((t2) => t2.type === series && Number(t2.date.slice(8)) === i3 + 1).reduce((a2, t2) => a2 + t2.amount, 0)), max = Math.max(1, ...daily), incDaily = Array.from({ length: days }, (_2, i3) => totals(rows.filter((t2) => Number(t2.date.slice(8)) === i3 + 1)).inc), best = incDaily.indexOf(Math.max(...incDaily)), sales = rows.filter((t2) => t2.type === "in" && t2.cat === "ventas"), worked = incDaily.filter((v2) => v2 > 0).length, met = data2.dailyGoal ? incDaily.filter((v2) => v2 >= data2.dailyGoal).length : 0, color2 = series === "in" ? "#5e9e12" : "#3a63c8", byCat = data2.categories.filter((c2) => c2.type === series).map((c2) => ({ id: c2.id, name: c2.name, icon: c2.icon, value: rows.filter((t2) => t2.type === series && t2.cat === c2.id).reduce((a2, t2) => a2 + t2.amount, 0) })).filter((r) => r.value).sort((a2, b2) => b2.value - a2.value), byMethod = METHODS.map((x3) => ({ id: x3.id, name: x3.name, icon: x3.icon, color: x3.color, value: rows.filter((t2) => t2.type === series && t2.method === x3.id).reduce((a2, t2) => a2 + t2.amount, 0) })).filter((r) => r.value).sort((a2, b2) => b2.value - a2.value);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "px-5 pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("header", { className: "safe-t pb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { className: "py-2 font-display text-[30px] font-semibold tracking-tight", children: "Informes" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { size: "sm", variant: "night", icon: "file", onClick: () => setPdf(!0), children: "Reporte PDF" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center justify-between rounded-full border border-ink/12 bg-white p-1 shadow-e1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconButton, { icon: "left", label: "Mes anterior", className: "!shadow-none", onClick: () => shift(-1) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "font-display text-[17px] font-semibold", "aria-live": "polite", children: [
            cap(MONTHS[m2 - 1]),
            " ",
            y2
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconButton, { icon: "right", label: "Mes siguiente", className: "!shadow-none", disabled: current2, onClick: () => shift(1) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ReportSheet, { open: pdf, onClose: () => setPdf(!1), user, month: ym }),
      rows.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          FolderCard,
          {
            fill: "var(--color-lime)",
            split: 0.46,
            tab: delta !== null && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "num rounded-full border border-ink/20 bg-white px-3.5 py-2 text-[12.5px] font-bold shadow-e1", children: [
              delta >= 0 ? "+" : "\u2212",
              Math.abs(delta),
              "% en ventas"
            ] }),
            children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "px-5 pb-5 pt-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[13px] font-semibold text-ink/70", children: "Te qued\xF3" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-3", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Money, { value: sum.net, hidden, animate: !0, className: "font-display text-[42px] font-semibold leading-none tracking-tight" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "mt-4 grid grid-cols-2 gap-3 border-t border-ink/15 pt-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[12.5px] text-ink/70", children: "Ingresos" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Money, { value: sum.inc, hidden, className: "font-display text-[18px] font-semibold" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[12.5px] text-ink/70", children: "Egresos" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Money, { value: sum.out, hidden, className: "font-display text-[18px] font-semibold" })
                ] })
              ] })
            ] })
          }
        ),
        delta !== null && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "mt-3 text-[12.5px] text-ink-3", children: [
          "Comparado con ",
          MONTHS[(m2 + 10) % 12],
          current2 ? `, hasta el d\xEDa ${cut}` : "",
          "."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-4 grid grid-cols-2 gap-2.5", children: [
          ["Venta promedio", sales.length ? cop(sales.reduce((a2, t2) => a2 + t2.amount, 0) / sales.length) : "Sin ventas"],
          ["Mejor d\xEDa", incDaily[best] ? `${best + 1} de ${MONTHS[m2 - 1]}` : "Sin ingresos"],
          ["Ingreso diario", worked ? cop(sum.inc / worked) : cop(0)],
          ["D\xEDas en la meta", data2.dailyGoal ? `${met} de ${worked}` : "Sin meta"]
        ].map(([k2, v2]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "min-w-0 rounded-[22px] border border-ink/10 bg-white p-4 shadow-e1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[12.5px] text-ink-3", children: k2 }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "num mt-0.5 truncate font-display text-[18px] font-semibold", children: hidden && String(v2).includes("$") ? "\u2022\u2022\u2022\u2022" : v2 })
        ] }, k2)) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-6", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Segmented, { label: "Qu\xE9 analizar", value: series, onChange: setSeries, options: [{ value: "in", label: "Ingresos" }, { value: "out", label: "Egresos" }] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SectionTitle, { children: "D\xEDa por d\xEDa" }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Card, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "num text-[13px] text-ink-2", "aria-live": "polite", children: sel === null ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            "Toca una barra para ver el d\xEDa. Tope: ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: hidden ? "\u2022\u2022\u2022\u2022" : short(max) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("b", { children: [
              sel + 1,
              " de ",
              MONTHS[m2 - 1],
              ":"
            ] }),
            " ",
            hidden ? "\u2022\u2022\u2022\u2022" : cop(daily[sel])
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "mt-3 flex h-32 items-end gap-[2px] border-b border-ink/15", children: daily.map((v2, i3) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              tabIndex: v2 ? 0 : -1,
              "aria-label": `D\xEDa ${i3 + 1}: ${cop(v2)}`,
              onClick: () => {
                fx("tap"), setSel(i3);
              },
              onPointerEnter: (e) => e.pointerType === "mouse" && setSel(i3),
              onFocus: () => setSel(i3),
              className: `flex h-full min-w-0 flex-1 items-end rounded-t ${sel === i3 ? "bg-mist" : ""}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(motion.span, { className: "block w-full rounded-t-[4px]", style: { background: color2, opacity: sel === null || sel === i3 ? 1 : 0.45 }, initial: { height: 0 }, animate: { height: v2 ? `${Math.max(3, v2 / max * 100)}%` : 0 }, transition: { delay: i3 * 0.01 } })
            },
            i3
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "num mt-1.5 flex justify-between text-[11.5px] text-ink-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: Math.ceil(days / 2) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: days })
          ] })
        ] }),
        byCat.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SectionTitle, { children: series === "in" ? "De d\xF3nde entra" : "En qu\xE9 se va" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(RankBars, { rows: byCat, hidden, color: color2 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SectionTitle, { children: series === "in" ? "C\xF3mo te pagan" : "C\xF3mo pagas" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(RankBars, { rows: byMethod, hidden, color: color2 }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "mt-4 text-center text-[13.5px] text-ink-3", children: [
          "No hay ",
          series === "in" ? "ingresos" : "egresos",
          " en este mes."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          Button,
          {
            className: "mt-5 w-full",
            variant: "outline",
            icon: "download",
            loading: busy,
            onClick: async () => {
              setBusy(!0), await exportCsv(data2, rows, ym), setBusy(!1);
            },
            children: [
              "Descargar ",
              MONTHS[m2 - 1],
              " en CSV"
            ]
          }
        )
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(EmptyState, { art: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Art, { name: "month" }), title: "Nada en este mes", text: "Cuando anotes movimientos, aqu\xED ver\xE1s en qu\xE9 se gana y en qu\xE9 se va la plata.", action: !current2 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { size: "md", variant: "outline", onClick: () => setYm(nowYM), children: "Ir al mes actual" }) })
    ] });
  }

