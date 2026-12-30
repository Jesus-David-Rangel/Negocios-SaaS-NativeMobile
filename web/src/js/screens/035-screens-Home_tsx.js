  // src/screens/Home.tsx
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  function Home({ user, onRegister, onOpenTx, onSeeAll, onLock, onProfile, onGoal }) {
    let data2 = useData(), owner = user.role === "owner", [chosen, setPeriod] = (0, import_react34.useState)("day"), period = owner ? chosen : "day", [confirmDemo, setConfirmDemo] = (0, import_react34.useState)(!1), hidden = data2.prefs.hideAmounts, today = isoDate(), from = period === "day" ? today : period === "week" ? addDays(today, -6) : today.slice(0, 8) + "01", inRange = data2.tx.filter((t3) => t3.date >= from && t3.date <= today), t2 = totals(inRange), todayInc = totals(data2.tx.filter((x3) => x3.date === today)).inc, goalPct = data2.dailyGoal ? Math.round(todayInc / data2.dailyGoal * 100) : 0, yesterdayInc = totals(data2.tx.filter((x3) => x3.date === addDays(today, -1))).inc, visible = owner ? data2.tx : data2.tx.filter((x3) => x3.date === today), recent = (0, import_react34.useMemo)(() => sorted(visible).slice(0, 5), [data2.tx, owner]), hasDemo = data2.tx.some((x3) => x3.demo), label = period === "day" ? "Te queda hoy" : period === "week" ? "Te queda, 7 d\xEDas" : "Te queda este mes", methods = METHODS.map((m2) => ({ id: m2.id, name: m2.name, icon: m2.icon, color: m2.color, value: inRange.filter((x3) => x3.type === "in" && x3.method === m2.id).reduce((a2, x3) => a2 + x3.amount, 0) })).filter((m2) => m2.value > 0).sort((a2, b2) => b2.value - a2.value), quick = [
      { label: "Venta", icon: "plus", draft: { type: "in", cat: "ventas" }, main: !0, tour: "sale" },
      { label: "Gasto", icon: "minus", draft: { type: "out" } },
      { label: "Recarga", icon: "smartphone", draft: { type: "in", cat: "recargas" } },
      { label: "Abono", icon: "notebook", draft: { type: "in", cat: "fiado" } }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "px-5 pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("header", { className: "safe-t flex items-center gap-3 pb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", onClick: onProfile, "aria-label": "Abrir mi perfil y la tienda", className: "press rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Avatar, { seed: user.avatar, size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "truncate text-[13.5px] text-ink-3", children: [
            "Hola, ",
            user.name.split(" ")[0]
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h1", { className: "truncate font-display text-[22px] font-semibold leading-tight tracking-tight", children: data2.storeName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconButton, { icon: hidden ? "eyeOff" : "eye", label: hidden ? "Mostrar cifras" : "Ocultar cifras", onClick: () => actions.setPrefs({ hideAmounts: !hidden }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(IconButton, { icon: "lock", label: "Bloquear", onClick: onLock })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { "data-tour": "balance", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          FolderCard,
          {
            split: 0.4,
            className: "z-10",
            tab: owner ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Segmented, { label: "Periodo", value: period, onChange: setPeriod, options: [{ value: "day", label: "Hoy" }, { value: "week", label: "7 d\xEDas" }, { value: "month", label: "Mes" }] }) : null,
            children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "px-5 pb-5 pt-4 text-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-[13px] text-white/65", children: label }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-3", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Money, { value: t2.net, hidden, animate: !0, className: `font-display font-semibold leading-none tracking-tight ${Math.abs(t2.net) >= 1e8 ? "text-[34px]" : "text-[44px]"}` }) }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "mt-2 text-[13px] text-white/65", children: period === "day" && yesterdayInc > 0 && !hidden ? `Ayer vendiste ${cop(yesterdayInc)}` : `${inRange.length} ${inRange.length === 1 ? "movimiento" : "movimientos"}` }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-4 grid grid-cols-2 gap-2.5", children: [["Entr\xF3", t2.inc, "in", "bg-lime text-ink"], ["Sali\xF3", t2.out, "out", "bg-[#4c82f7] text-white"]].map(([name, v2, icon, c2]) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex min-w-0 items-center gap-2.5 rounded-[20px] border border-white/10 bg-white/8 p-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: `grid size-9 shrink-0 place-items-center rounded-full ${c2}`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon2, { name: icon, size: 18, stroke: 2.4 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "block text-[12px] text-white/65", children: name }),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Money, { value: v2, hidden, className: "block truncate text-[15px] font-semibold" })
                ] })
              ] }, name)) })
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => {
              fx("tap"), onGoal();
            },
            disabled: !owner,
            className: "press relative -mt-7 block w-full rounded-b-[28px] border border-ink/25 bg-sun px-5 pb-3.5 pt-10 text-left shadow-e2 disabled:!cursor-default disabled:!opacity-100",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "flex items-baseline justify-between gap-3 text-[13.5px] font-semibold", children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: data2.dailyGoal ? goalPct >= 100 ? "Meta de hoy cumplida" : hidden ? "Meta de hoy" : `Faltan ${cop(data2.dailyGoal - todayInc)} para la meta` : "Pon una meta de venta diaria" }),
                data2.dailyGoal > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "num font-display text-[18px]", children: [
                  goalPct,
                  "%"
                ] })
              ] }),
              data2.dailyGoal > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "mt-2 block h-2.5 overflow-hidden rounded-full border border-ink/15 bg-white/60", role: "progressbar", "aria-label": "Avance de la meta diaria", "aria-valuenow": Math.min(100, goalPct), "aria-valuemin": 0, "aria-valuemax": 100, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(motion.span, { className: "block h-full rounded-full bg-ink", initial: { width: 0 }, animate: { width: `${Math.min(100, goalPct)}%` }, transition: { duration: 0.7, ease: "easeOut" } }) })
            ]
          }
        )
      ] }),
      nzh(nzDue, {}),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-5 grid grid-cols-4 gap-2.5", "data-tour": "quick", children: quick.map((q2) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
        "button",
        {
          type: "button",
          "data-tour": q2.tour,
          onClick: () => {
            fx("open"), onRegister(q2.draft);
          },
          className: `press flex h-[78px] flex-col items-center justify-center gap-1.5 rounded-[24px] border text-[12.5px] font-semibold ${q2.main ? "border-ink/25 bg-lime shadow-e2" : "border-ink/12 bg-white shadow-e1"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: `grid size-8 place-items-center rounded-full ${q2.main ? "bg-night text-white" : "bg-mist"}`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon2, { name: q2.icon, size: 17, stroke: 2.4 }) }),
            q2.label
          ]
        },
        q2.label
      )) }),
      hasDemo && owner && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-4 flex items-center gap-3 rounded-[22px] border border-dashed border-ink/30 bg-white/60 py-2.5 pl-4 pr-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon2, { name: "sparkles", size: 18, className: "shrink-0 text-leaf" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "flex-1 text-[13px] leading-snug", children: [
          "Incluye ",
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "datos de ejemplo" }),
          " para que explores."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { variant: "outline", size: "sm", onClick: () => setConfirmDemo(!0), children: "Borrarlos" })
      ] }),
      data2.tx.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        EmptyState,
        {
          art: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Art, { name: "register" }),
          title: "Tu caja est\xE1 lista",
          text: "Anota la primera venta del d\xEDa y aqu\xED ver\xE1s cu\xE1nto te va quedando.",
          action: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "md", icon: "plus", onClick: () => onRegister({ type: "in" }), children: "Anotar venta" })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        owner && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Week, { tx: data2.tx, hidden }),
        methods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SectionTitle, { children: "C\xF3mo te pagaron" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(RankBars, { rows: methods, hidden, color: "#5e9e12" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SectionTitle, { action: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { variant: "soft", size: "sm", onClick: onSeeAll, children: "Ver todos" }), children: "\xDAltimos movimientos" }),
        recent.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "space-y-2.5", children: recent.map((x3) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TxRow, { tx: x3, cats: data2.categories, hidden, onClick: () => onOpenTx(x3) }, x3.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(EmptyState, { art: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Art, { name: "today" }), title: "Nada anotado hoy", text: "La primera venta del turno aparecer\xE1 aqu\xED." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        Dialog,
        {
          open: confirmDemo,
          onClose: () => setConfirmDemo(!1),
          icon: "trash",
          title: "\xBFBorrar los datos de ejemplo?",
          confirm: "Borrar",
          body: "Se quitan solo los movimientos de ejemplo. Lo que t\xFA anotaste se queda.",
          onConfirm: () => {
            update((d2) => ({ tx: d2.tx.filter((x3) => !x3.demo) })), fx("remove"), toast("Datos de ejemplo borrados", { icon: "trash" });
          }
        }
      )
    ] });
  }
  function Week({ tx, hidden }) {
    let today = isoDate(), days = Array.from({ length: 7 }, (_2, i3) => {
      let d2 = addDays(today, i3 - 6);
      return { d: d2, ...totals(tx.filter((x3) => x3.date === d2)) };
    }), [sel, setSel] = (0, import_react34.useState)(6), max = Math.max(1, ...days.flatMap((d2) => [d2.inc, d2.out])), s2 = days[sel];
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SectionTitle, { children: "Tu semana" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Card, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex items-end justify-between gap-3", "aria-live": "polite", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "text-[13px] font-semibold text-ink-2", children: sel === 6 ? "Hoy" : cap(WEEKDAYS[parseISO(s2.d).getDay()]) }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "flex gap-4 text-right", children: [["Ingresos", s2.inc, "#5e9e12"], ["Egresos", s2.out, "#3a63c8"]].map(([n, v2, c2]) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "flex items-center justify-end gap-1.5 text-[12px] text-ink-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "size-2 rounded-full", style: { background: c2 } }),
              n
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "num font-display text-[17px] font-semibold", children: hidden ? "\u2022\u2022\u2022\u2022" : cop(v2) })
          ] }, n)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-4 flex h-36 items-stretch gap-1 border-b border-ink/15", children: days.map((d2, i3) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          "button",
          {
            type: "button",
            onClick: () => {
              fx("tap"), setSel(i3);
            },
            onPointerEnter: (e) => e.pointerType === "mouse" && setSel(i3),
            onFocus: () => setSel(i3),
            "aria-label": `${WEEKDAYS[parseISO(d2.d).getDay()]}: ingresos ${cop(d2.inc)}, egresos ${cop(d2.out)}`,
            "aria-pressed": sel === i3,
            className: `flex flex-1 items-end justify-center gap-[2px] rounded-t-xl px-0.5 transition-colors ${sel === i3 ? "bg-mist" : "hover:bg-mist/60"}`,
            children: [[d2.inc, "#5e9e12"], [d2.out, "#3a63c8"]].map(([v2, c2], k2) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(motion.span, { className: "w-[11px] rounded-t-[4px]", style: { background: c2 }, initial: { height: 0 }, animate: { height: v2 ? `${Math.max(3, v2 / max * 94)}%` : 0 }, transition: { delay: i3 * 0.03, duration: 0.45, ease: "easeOut" } }, k2))
          },
          d2.d
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-1.5 flex gap-1 text-center text-[11.5px] text-ink-3", children: days.map((d2, i3) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: `flex-1 ${sel === i3 ? "font-bold text-ink" : ""}`, children: i3 === 6 ? "Hoy" : cap(WEEKDAYS[parseISO(d2.d).getDay()]).slice(0, 3) }, d2.d)) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "mt-2 text-[11.5px] text-ink-3", children: [
          "Tope de la escala: ",
          hidden ? "\u2022\u2022\u2022\u2022" : short(max)
        ] })
      ] })
    ] });
  }

