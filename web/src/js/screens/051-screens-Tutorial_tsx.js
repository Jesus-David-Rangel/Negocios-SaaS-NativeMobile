  // src/screens/Tutorial.tsx
  var import_react42 = __toESM(require_react());
  var import_jsx_runtime22 = __toESM(require_jsx_runtime()), STEPS = [
    { target: "balance", title: "Tu caja de un vistazo", text: "Aqu\xED ves lo que te va quedando. Cambia entre hoy, 7 d\xEDas o el mes." },
    { target: "sale", title: "Prueba anotar una venta", text: "Toca el bot\xF3n Venta. Es una pr\xE1ctica y no se guarda.", practice: !0 },
    { target: "nav-movs", title: "Todo queda en el historial", text: "Busca, filtra, corrige o borra cualquier movimiento." },
    { target: "nav-fiados", title: "Fiados bajo control", text: "Clientes, deudas y abonos, separados del dinero en caja." },
    { target: "nav-store", title: "Ajusta tu tienda", text: "Usuarios, categor\xEDas, sonidos y copias de seguridad viven aqu\xED." }
  ];
  function Tutorial({ step, root, onNext, onPrev, onSkip, onPractice }) {
    let [rect, setRect] = (0, import_react42.useState)(null), s2 = STEPS[step];
    if ((0, import_react42.useLayoutEffect)(() => {
      let measure = () => {
        let host = root.current, el = host?.querySelector(`[data-tour="${s2.target}"]`);
        if (!host || !el) return;
        let a2 = host.getBoundingClientRect(), b2 = el.getBoundingClientRect();
        setRect({ x: b2.left - a2.left - host.clientLeft - 6, y: b2.top - a2.top - host.clientTop - 6, w: b2.width + 12, h: b2.height + 12, H: host.clientHeight });
      };
      root.current?.querySelector(`[data-tour="${s2.target}"]`)?.scrollIntoView({ block: "nearest" }), measure();
      let t2 = window.setTimeout(measure, 350);
      return window.addEventListener("resize", measure), () => {
        window.clearTimeout(t2), window.removeEventListener("resize", measure);
      };
    }, [s2.target, root]), (0, import_react42.useEffect)(() => {
      let h2 = (e) => {
        e.key === "Escape" && onSkip();
      };
      return window.addEventListener("keydown", h2), () => window.removeEventListener("keydown", h2);
    }), !rect) return null;
    let below = rect.y + rect.h + 230 < rect.H;
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "absolute inset-0 z-[60]", role: "dialog", "aria-modal": "true", "aria-label": "Recorrido de la app", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        motion.div,
        {
          className: "pointer-events-none absolute rounded-[28px] border-2 border-lime",
          style: { boxShadow: "0 0 0 2000px rgb(16 29 24 / .68)" },
          initial: !1,
          animate: { left: rect.x, top: rect.y, width: rect.w, height: rect.h },
          transition: spring2
        }
      ),
      s2.practice && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", "aria-label": "Probar: anotar una venta", onClick: onPractice, className: "absolute rounded-[28px]", style: { left: rect.x, top: rect.y, width: rect.w, height: rect.h }, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(motion.span, { className: "absolute inset-0 rounded-[28px] border-2 border-sun", animate: { scale: [1, 1.18], opacity: [1, 0] }, transition: { repeat: 1 / 0, duration: 1.3 } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
        motion.div,
        {
          initial: { opacity: 0, y: below ? -8 : 8 },
          animate: { opacity: 1, y: 0 },
          className: "absolute inset-x-5 rounded-[28px] border border-ink/20 bg-white p-5 shadow-e3",
          style: below ? { top: rect.y + rect.h + 14 } : { bottom: rect.H - rect.y + 14 },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "num text-[12.5px] font-semibold text-ink-3", children: [
              step + 1,
              " de ",
              STEPS.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { className: "mt-1 font-display text-[21px] font-semibold leading-tight", children: s2.title }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "mt-1 text-[14px] leading-relaxed text-ink-2", children: s2.text }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "mt-4 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Button, { variant: "ghost", size: "sm", className: "!px-1", onClick: onSkip, children: "Omitir" }),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "flex-1" }),
              step > 0 && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Button, { variant: "soft", size: "sm", onClick: onPrev, children: "Atr\xE1s" }),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Button, { size: "sm", variant: s2.practice ? "soft" : "lime", onClick: onNext, children: step === STEPS.length - 1 ? "Empezar" : s2.practice ? "Saltar pr\xE1ctica" : "Siguiente" })
            ] })
          ]
        },
        step
      )
    ] });
  }

