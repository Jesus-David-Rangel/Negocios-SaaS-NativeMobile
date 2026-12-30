  // src/screens/Register.tsx
  var import_react40 = __toESM(require_react());
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  function Register({ draft, userId, onClose, onPracticeDone }) {
    let data2 = useData(), [type, setType] = (0, import_react40.useState)("in"), [digits, setDigits] = (0, import_react40.useState)(""), [cat, setCat] = (0, import_react40.useState)("ventas"), [method, setMethod] = (0, import_react40.useState)("efectivo"), [date, setDate] = (0, import_react40.useState)(isoDate()), [note, setNote] = (0, import_react40.useState)(""), [panel, setPanel] = (0, import_react40.useState)(null), [done, setDone] = (0, import_react40.useState)(null), [overflow, setOverflow] = (0, import_react40.useState)(!1), shake = useAnimationControls(), timer2 = (0, import_react40.useRef)(), firstCat = (t2) => data2.categories.find((c2) => c2.type === t2 && !c2.archived)?.id ?? "";
    (0, import_react40.useEffect)(() => {
      if (!draft) return;
      let src = draft.edit ?? draft.copy, t2 = src?.type ?? draft.type;
      return setType(t2), setDigits(src ? String(src.amount) : ""), setCat(src?.cat ?? draft.cat ?? firstCat(t2)), setMethod(src?.method ?? "efectivo"), setDate(draft.edit?.date ?? isoDate()), setNote(src?.note ?? ""), setPanel(null), setDone(null), setOverflow(!1), () => window.clearTimeout(timer2.current);
    }, [draft]);
    let amount = Number(digits || 0), cats = data2.categories.filter((c2) => c2.type === type && (c2.id !== "fiado" || cat === "fiado") && (!c2.archived || c2.id === cat)), badDate = !date || date > isoDate(), problem = amount ? amount > 999999999 ? "El valor es demasiado alto" : cats.some((c2) => c2.id === cat) ? badDate ? "Revisa la fecha" : "" : "Elige una categor\xEDa" : "Escribe el valor", key = (k2) => {
      setOverflow(!1), setDigits((d2) => {
        if (k2 === "clear") return "";
        if (k2 === "del") return d2.slice(0, -1);
        if (!d2 && (k2 === "0" || k2 === "000")) return d2;
        let next = d2 + k2;
        return next.length > 9 ? (setOverflow(!0), fx("error"), shake.start({ x: [0, -10, 10, -6, 0] }), d2) : next;
      });
    }, add = (n) => {
      setOverflow(!1), setDigits(String(Math.min(999999999, amount + n)));
    }, save = (another = !1) => {
      if (problem || done) {
        problem && (fx("error"), shake.start({ x: [0, -10, 10, -6, 0] }));
        return;
      }
      let d2 = draft;
      if (!d2.practice) {
        let tx = {
          id: d2.edit?.id ?? uid(),
          type,
          amount,
          cat,
          method,
          date,
          note: note.trim(),
          time: d2.edit?.time ?? hhmm(),
          userId: d2.edit?.userId ?? userId,
          createdAt: d2.edit?.createdAt ?? Date.now()
        };
        d2.edit ? actions.editTx(tx) : actions.addTx(tx);
      }
      if (fx("success"), another) {
        toast(`${type === "in" ? "Ingreso" : "Egreso"} de ${cop(amount)} guardado`), setDigits(""), setNote(""), setPanel(null);
        return;
      }
      setDone({ amount, type }), timer2.current = window.setTimeout(() => {
        onClose(), d2.practice && onPracticeDone();
      }, 1100);
    };
    (0, import_react40.useEffect)(() => {
      if (!draft) return;
      let h2 = (e) => {
        e.key === "Enter" && e.target.tagName !== "BUTTON" && (e.preventDefault(), save());
      };
      return window.addEventListener("keydown", h2), () => window.removeEventListener("keydown", h2);
    });
    let noun = type === "in" ? "ingreso" : "egreso", title = draft?.practice ? "Pr\xE1ctica" : draft?.edit ? `Editar ${noun}` : `Nuevo ${noun}`;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      Sheet,
      {
        open: !!draft,
        onClose,
        title,
        full: !0,
        footer: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          panel !== "note" && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "mx-auto mb-2.5 max-w-[360px]", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Keypad, { compact: !0, onKey: key, disabled: !!done }) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex gap-2.5", children: [
            !draft?.edit && !draft?.practice && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Button, { variant: "outline", icon: "plus", "aria-label": "Guardar y anotar otro", title: "Guardar y anotar otro", disabled: !!problem, onClick: () => save(!0), className: "!px-4", children: "Otro" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Button, { className: "flex-1", variant: type === "in" ? "lime" : "night", icon: "check", disabled: !!problem || !!done, onClick: () => save(), children: problem || (draft?.edit ? "Guardar cambios" : `Guardar ${noun}`) })
          ] })
        ] }),
        children: [
          draft?.practice && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "mb-3 rounded-2xl border border-ink/15 bg-sun/60 px-4 py-2.5 text-[13.5px] font-semibold", children: "Escribe cualquier valor y guarda. Nada de esto se anota." }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            Segmented,
            {
              label: "Tipo de movimiento",
              value: type,
              options: [{ value: "in", label: "Ingreso" }, { value: "out", label: "Egreso" }],
              onChange: (v2) => {
                setType(v2), setCat(firstCat(v2));
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(motion.div, { animate: shake, className: "amount py-4 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: `num font-display font-semibold leading-none tracking-tight ${digits.length > 7 ? "text-[40px]" : "text-[52px]"} ${amount ? "" : "text-ink/25"}`, role: "status", "aria-label": `Valor: ${cop(amount)} pesos colombianos`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "mr-2 align-[0.3em] text-[0.45em]", children: "$" }),
              num(amount),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(motion.span, { "aria-hidden": !0, animate: { opacity: [1, 0, 1] }, transition: { repeat: 1 / 0, duration: 1.1 }, className: "ml-1 inline-block h-[0.8em] w-[3px] rounded bg-leaf-mark align-[-0.04em]" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: `mt-1.5 min-h-5 text-[12.5px] font-semibold ${overflow ? "text-danger" : amount >= 5e6 ? "text-[#8a5a00]" : "text-ink-3"}`, "aria-live": "polite", children: overflow ? `El m\xE1ximo es ${cop(999999999)}` : amount >= 5e6 ? "Es un valor alto. Revisa los ceros." : "Pesos colombianos" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: `scroll -mx-5 flex gap-2 overflow-x-auto px-5 pb-3 ${draft?.practice ? "!hidden" : ""}`, children: [1e3, 2e3, 5e3, 1e4, 2e4, 5e4].map((n) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", onClick: () => {
            fx("tap"), add(n);
          }, className: "press num h-9 shrink-0 rounded-full border border-ink/12 bg-mist px-3.5 text-[13px] font-semibold", children: [
            "+",
            num(n)
          ] }, n)) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "scroll -mx-5 flex gap-2 overflow-x-auto px-5 py-1", role: "radiogroup", "aria-label": "Categor\xEDa", children: cats.map((c2) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": c2.id === cat,
              onClick: () => {
                fx("tap"), setCat(c2.id);
              },
              className: `press flex h-[74px] w-[84px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-[22px] border px-1 text-center text-[11.5px] font-semibold leading-tight ${c2.id === cat ? type === "in" ? "border-ink/40 bg-lime" : "border-night bg-night text-white" : "border-ink/10 bg-white text-ink-2"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon2, { name: c2.icon, size: 21 }),
                c2.name
              ]
            },
            c2.id
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "scroll -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 py-1", role: "group", "aria-label": "Medio de pago", children: METHODS.map((m2) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Chip, { icon: m2.icon, on: method === m2.id, onClick: () => setMethod(m2.id), children: m2.name }, m2.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: `mt-2 flex gap-2 ${draft?.practice ? "!hidden" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Chip, { icon: "calendar", on: panel === "date", onClick: () => setPanel(panel === "date" ? null : "date"), children: date ? dayLabel(date) : "Fecha" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Chip, { icon: "edit", on: panel === "note", onClick: () => setPanel(panel === "note" ? null : "note"), children: note ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "max-w-32 truncate", children: note }) : "Nota" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AnimatePresence, { initial: !1, children: panel && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: spring2, className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "px-0.5 pb-1 pt-3", children: panel === "date" ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Chip, { on: date === isoDate(), onClick: () => setDate(isoDate()), children: "Hoy" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Chip, { on: date === addDays(isoDate(), -1), onClick: () => setDate(addDays(isoDate(), -1)), children: "Ayer" }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("input", { type: "date", "aria-label": "Otra fecha", "aria-invalid": badDate, className: "field !h-10 min-w-0 flex-1", max: isoDate(), value: date, onChange: (e) => setDate(e.target.value) }),
            badDate && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "w-full text-[12.5px] font-semibold text-danger", children: "Elige hoy o una fecha anterior." })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("input", { autoFocus: !0, className: "field", "aria-label": "Nota", placeholder: "Ej. pan y leche de do\xF1a Rosa", maxLength: 60, value: note, onChange: (e) => setNote(e.target.value) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "num mt-1 text-right text-[12px] text-ink-3", children: [
              note.length,
              "/60"
            ] })
          ] }) }) }, panel) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AnimatePresence, { children: done && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(motion.div, { className: "absolute inset-0 z-20 flex flex-col items-center justify-center rounded-t-[36px] bg-paper", initial: { opacity: 0 }, animate: { opacity: 1 }, role: "status", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(motion.div, { initial: { scale: 0.4 }, animate: { scale: 1 }, transition: { type: "spring", stiffness: 300, damping: 18 }, className: "grid size-28 place-items-center rounded-full border border-ink/25 bg-lime shadow-e3", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("svg", { width: "58", height: "58", viewBox: "0 0 24 24", fill: "none", stroke: "#101d18", strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(motion.path, { d: "M5 12.5l4.5 4.5L19 7.5", initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay: 0.15, duration: 0.35 } }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "num mt-6 font-display text-[34px] font-semibold", children: cop(done.amount) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "text-[15px] text-ink-2", children: draft?.practice ? "\xA1As\xED de f\xE1cil!" : `${done.type === "in" ? "Ingreso" : "Egreso"} guardado` })
          ] }) })
        ]
      }
    );
  }

