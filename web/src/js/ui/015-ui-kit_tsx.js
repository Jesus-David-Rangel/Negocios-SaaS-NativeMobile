  // src/ui/kit.tsx
  var import_jsx_runtime8 = __toESM(require_jsx_runtime()), spring2 = { type: "spring", stiffness: 420, damping: 36 }, VARIANTS = {
    lime: "bg-lime text-ink border-ink/25 shadow-e2",
    night: "bg-night text-white border-night shadow-e2",
    soft: "bg-mist text-ink border-ink/10",
    outline: "bg-white text-ink border-ink/20 shadow-e1",
    danger: "bg-danger text-white border-danger shadow-e2",
    ghost: "bg-transparent text-ink-2 border-transparent"
  };
  function Button({ variant = "lime", icon, loading, success, size = "lg", className = "", children, onClick, disabled, type = "button", ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "button",
      {
        type,
        disabled: disabled || loading,
        "aria-busy": loading || void 0,
        onClick: (e) => {
          fx("tap"), onClick?.(e);
        },
        className: `press inline-flex items-center justify-center gap-2 rounded-full border font-semibold ${size === "lg" ? "h-14 px-6 text-[16px]" : size === "md" ? "h-11 px-5 text-[14.5px]" : "h-9 px-4 text-[13px]"} ${VARIANTS[variant]} ${className}`,
        ...rest,
        children: [
          loading ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "loader", size: 18, className: "spin" }) : success ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "check", size: 18, stroke: 3 }) : icon ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: icon, size: 18, stroke: 2.2 }) : null,
          children
        ]
      }
    );
  }
  function IconButton({ icon, label, onClick, className = "", active, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "button",
      {
        type: "button",
        "aria-label": label,
        title: label,
        onClick: (e) => {
          fx("tap"), onClick?.(e);
        },
        className: `press grid size-11 shrink-0 place-items-center rounded-full border ${active ? "bg-night border-night text-white" : "bg-white border-ink/14 text-ink shadow-e1"} ${className}`,
        ...rest,
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: icon, size: 19 })
      }
    );
  }
  function Segmented({ value, onChange, options, dark, label, className = "" }) {
    let id3 = (0, import_react30.useId)();
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { role: "radiogroup", "aria-label": label, className: `flex rounded-full p-1 ${dark ? "bg-white/10" : "bg-mist hair"} ${className}`, children: options.map((o2) => {
      let on = o2.value === value;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": on,
          onClick: () => {
            fx("tap"), onChange(o2.value);
          },
          className: `relative min-h-9 flex-1 whitespace-nowrap rounded-full px-3 text-[13.5px] font-semibold transition-colors ${on ? dark ? "text-ink" : "text-white" : dark ? "text-white/70 hover:text-white" : "text-ink-2 hover:text-ink"}`,
          children: [
            on && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(motion.span, { layoutId: id3, transition: spring2, className: `absolute inset-0 rounded-full ${dark ? "bg-lime" : "bg-night"}` }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "relative", children: o2.label })
          ]
        },
        o2.value
      );
    }) });
  }
  function Chip({ on, onClick, icon, children, disabled }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "button",
      {
        type: "button",
        "aria-pressed": on,
        disabled,
        onClick: () => {
          fx("tap"), onClick?.();
        },
        className: `press inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[13.5px] font-semibold ${on ? "bg-night border-night text-white" : "bg-white border-ink/15 text-ink-2"}`,
        children: [
          icon && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: icon, size: 16 }),
          children
        ]
      }
    );
  }
  function Switch({ on, onChange, label }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": on,
        "aria-label": label,
        onClick: () => {
          onChange(!on), fx("tap");
        },
        className: `press relative h-8 w-[52px] shrink-0 rounded-full border ${on ? "bg-lime border-ink/30" : "bg-mist-2 border-ink/15"}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(motion.span, { initial: !1, animate: { x: on ? 21 : 2 }, transition: spring2, className: `absolute left-0 top-[2px] size-[26px] rounded-full shadow-e2 ${on ? "bg-night" : "bg-white"}` })
      }
    );
  }
  function Field({ label, error, hint, children }) {
    let id3 = (0, import_react30.useId)();
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { htmlFor: id3, className: "mb-1.5 block text-[13.5px] font-semibold text-ink-2", children: label }),
      import_react30.default.cloneElement(children, { id: id3, "aria-invalid": !!error, "aria-describedby": `${id3}-m` }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { id: `${id3}-m`, role: error ? "alert" : void 0, className: `mt-1.5 flex min-h-5 items-center gap-1.5 text-[12.5px] ${error ? "font-semibold text-danger" : "text-ink-3"}`, children: [
        error && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "alert", size: 14 }),
        error || hint
      ] })
    ] });
  }
  function useCountUp(value, ms = 600) {
    let [shown, setShown] = (0, import_react30.useState)(value), from = (0, import_react30.useRef)(value);
    return (0, import_react30.useEffect)(() => {
      let start2 = performance.now(), a2 = from.current, raf = 0, step = (t2) => {
        let p2 = Math.min(1, (t2 - start2) / ms), v2 = a2 + (value - a2) * (1 - Math.pow(1 - p2, 3));
        from.current = v2, setShown(v2), p2 < 1 && (raf = requestAnimationFrame(step));
      };
      return raf = requestAnimationFrame(step), () => cancelAnimationFrame(raf);
    }, [value, ms]), Math.round(shown);
  }
  function Money({ value, hidden, className = "", animate }) {
    let v2 = useCountUp(value, animate ? 650 : 0);
    return hidden ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className, "aria-label": "Cifra oculta", children: "$ \u2022\u2022\u2022\u2022\u2022\u2022" }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: `num whitespace-nowrap ${className}`, "aria-label": cop(value), children: cop(animate ? v2 : value) });
  }
  function Avatar({ seed, size = 44, className = "" }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: avatarUri(seed), alt: "", width: size, height: size, className: `hair shrink-0 rounded-full ${className}`, style: { width: size, height: size } });
  }
  var overlay = (node) => (0, import_react_dom.createPortal)(node, document.getElementById("device") ?? document.body);
  function useEscape(open2, close) {
    let fn = (0, import_react30.useRef)(close);
    fn.current = close, (0, import_react30.useEffect)(() => {
      if (!open2) return;
      let h2 = (e) => {
        e.key === "Escape" && fn.current();
      };
      return window.addEventListener("keydown", h2), () => window.removeEventListener("keydown", h2);
    }, [open2]);
  }
  function useFocusTrap(open2) {
    let ref = (0, import_react30.useRef)(null);
    return (0, import_react30.useEffect)(() => {
      if (!open2) return;
      let prev = document.activeElement;
      ref.current?.focus({ preventScroll: !0 });
      let h2 = (e) => {
        if (e.key !== "Tab" || !ref.current) return;
        let f2 = ref.current.querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]');
        if (!f2.length) return;
        let first = f2[0], last2 = f2[f2.length - 1];
        e.shiftKey && (document.activeElement === first || document.activeElement === ref.current) ? (e.preventDefault(), last2.focus()) : !e.shiftKey && document.activeElement === last2 && (e.preventDefault(), first.focus());
      }, el = ref.current;
      return el?.addEventListener("keydown", h2), () => {
        el?.removeEventListener("keydown", h2), prev?.focus?.({ preventScroll: !0 });
      };
    }, [open2]), ref;
  }
  // Cada vista se anima solo la primera vez que se muestra desde que se abre la app.
  var nzSeen = /* @__PURE__ */ new Set();
  function Once({ id, children }) {
    let [seen] = (0, import_react30.useState)(() => nzSeen.has(id));
    (0, import_react30.useEffect)(() => {
      nzSeen.add(id);
    }, [id]);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(MotionConfig, { skipAnimations: seen, children });
  }
  function Sheet({ open: open2, onClose, title, children, full, footer }) {
    useEscape(open2, onClose);
    let ref = useFocusTrap(open2), drag2 = useDragControls();
    return overlay(
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AnimatePresence, { children: open2 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Once, { id: "sheet:" + title, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "absolute inset-0 z-40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          motion.button,
          {
            "aria-label": "Cerrar",
            tabIndex: -1,
            onClick: onClose,
            className: "absolute inset-0 cursor-default bg-ink/40",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          motion.div,
          {
            ref,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": title,
            tabIndex: -1,
            initial: { y: "100%" },
            animate: { y: 0 },
            exit: { y: "105%" },
            transition: { type: "spring", stiffness: 380, damping: 40 },
            drag: "y",
            dragControls: drag2,
            dragListener: !1,
            dragConstraints: { top: 0, bottom: 0 },
            dragElastic: { top: 0, bottom: 0.6 },
            onDragEnd: (_2, i3) => {
              (i3.offset.y > 110 || i3.velocity.y > 600) && onClose();
            },
            className: `absolute inset-x-0 bottom-0 flex flex-col rounded-t-[36px] border-t border-ink/20 bg-paper shadow-e3 outline-none ${full ? "top-[max(10px,env(safe-area-inset-top))]" : "max-h-[90%]"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { onPointerDown: (e) => drag2.start(e), className: "shrink-0 cursor-grab touch-none px-5 pt-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mx-auto mb-2 h-1 w-10 rounded-full bg-ink/20" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-3 pb-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "font-display text-[22px] font-semibold tracking-tight", children: title }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconButton, { icon: "x", label: "Cerrar", onClick: onClose, onPointerDown: (e) => e.stopPropagation() })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "scroll min-h-0 flex-1 px-5 pb-4", children }),
              footer && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "safe-b shrink-0 border-t border-ink/10 px-5 pt-3", children: footer })
            ]
          }
        )
      ] }) }, "once") })
    );
  }
  function Dialog({ open: open2, onClose, title, body, icon = "alert", tone: tone2 = "danger", confirm, onConfirm, requireWord }) {
    useEscape(open2, onClose);
    let ref = useFocusTrap(open2), [word, setWord] = (0, import_react30.useState)("");
    (0, import_react30.useEffect)(() => {
      open2 || setWord("");
    }, [open2]);
    let ok = !requireWord || word.trim().toUpperCase() === requireWord;
    return overlay(
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AnimatePresence, { children: open2 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Once, { id: "dialog:" + title, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(motion.div, { className: "absolute inset-0 z-50 grid place-items-center bg-ink/45 p-6", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        motion.div,
        {
          ref,
          role: "alertdialog",
          "aria-modal": "true",
          "aria-label": title,
          tabIndex: -1,
          initial: { scale: 0.92, y: 10 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.95 },
          transition: spring2,
          className: "w-full max-w-[340px] rounded-[32px] border border-ink/20 bg-white p-6 text-center shadow-e3 outline-none",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: `mx-auto mb-4 grid size-14 place-items-center rounded-full ${tone2 === "danger" ? "bg-danger-soft text-danger" : "bg-lime text-ink"}`, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: icon, size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "font-display text-[21px] font-semibold leading-tight", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mt-2 text-[14.5px] leading-relaxed text-ink-2", children: body }),
            requireWord && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { className: "field mt-4 text-center uppercase", "aria-label": `Escribe ${requireWord} para confirmar`, placeholder: `Escribe ${requireWord}`, value: word, onChange: (e) => setWord(e.target.value) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mt-5 grid grid-cols-2 gap-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Button, { variant: "soft", size: "md", onClick: onClose, children: "Cancelar" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Button, { variant: tone2 === "danger" ? "danger" : "lime", size: "md", disabled: !ok, onClick: () => {
                onConfirm(), onClose();
              }, children: confirm })
            ] })
          ]
        }
      ) }) }, "once") })
    );
  }
  var current = null, tId = 0, tTimer, subs = /* @__PURE__ */ new Set(), emit = () => subs.forEach((s2) => s2());
  function toast(text, opts = {}) {
    current = { id: ++tId, text, icon: opts.icon ?? "check", action: opts.action }, window.clearTimeout(tTimer), tTimer = window.setTimeout(() => {
      current = null, emit();
    }, opts.action ? 6e3 : 2800), emit();
  }
  function Toaster() {
    let t2 = (0, import_react30.useSyncExternalStore)((l2) => (subs.add(l2), () => {
      subs.delete(l2);
    }), () => current);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { "aria-live": "polite", className: "pointer-events-none absolute inset-x-4 top-[max(12px,env(safe-area-inset-top))] z-[70] flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AnimatePresence, { mode: "popLayout", children: t2 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      motion.div,
      {
        initial: { y: -40, opacity: 0, scale: 0.9 },
        animate: { y: 0, opacity: 1, scale: 1 },
        exit: { y: -30, opacity: 0, scale: 0.95 },
        transition: spring2,
        className: "pointer-events-auto flex max-w-full items-center gap-3 rounded-full border border-night bg-night py-2 pl-2 pr-4 text-white shadow-e3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "grid size-8 shrink-0 place-items-center rounded-full bg-lime text-ink", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: t2.icon, size: 16, stroke: 2.6 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[13.5px] font-semibold leading-tight", children: t2.text }),
          t2.action && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "press ml-1 rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-bold text-lime", onClick: () => {
            t2.action.run(), current = null, emit();
          }, children: t2.action.label })
        ]
      },
      t2.id
    ) }) });
  }
  function FolderCard({ children, tab, fill = "var(--color-night)", className = "", notch = 50, split: split2 = 0.46 }) {
    let ref = (0, import_react30.useRef)(null), [box, setBox] = (0, import_react30.useState)({ w: 0, h: 0 });
    (0, import_react30.useLayoutEffect)(() => {
      let el = ref.current, measure = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
      measure();
      let ro = new ResizeObserver(measure);
      return ro.observe(el), () => ro.disconnect();
    }, []);
    let { w: w2, h: h2 } = box, r = 30, x3 = w2 * split2, d2 = w2 ? `M${r} 0H${x3 - 14}C${x3 + 24} 0 ${x3 + 22} ${notch} ${x3 + 62} ${notch}H${w2 - r}Q${w2} ${notch} ${w2} ${notch + r}V${h2 - r}Q${w2} ${h2} ${w2 - r} ${h2}H${r}Q0 ${h2} 0 ${h2 - r}V${r}Q0 0 ${r} 0Z` : "";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { ref, className: `relative ${className}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("svg", { className: "absolute inset-0 overflow-visible", width: w2, height: h2, "aria-hidden": !0, style: { filter: "drop-shadow(0 14px 18px rgb(16 29 24 / .2))" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: d2, fill, stroke: "rgb(16 29 24 / .35)", strokeWidth: "1" }) }),
      tab && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute right-0 top-0 z-10 flex h-[42px] items-center justify-end", style: { width: w2 - x3 - 46 }, children: tab }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "relative", children })
    ] });
  }
  function EmptyState({ art, title, text, action }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(motion.div, { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, className: "flex flex-col items-center px-6 py-6 text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mb-3 aspect-[4/3] w-52", "aria-hidden": !0, children: art }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "font-display text-[19px] font-semibold", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "mt-1 max-w-[280px] text-[14px] leading-relaxed text-ink-2", children: text }),
      action && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mt-4", children: action })
    ] });
  }
  function Keypad({ onKey, extra = "000", compact, disabled }) {
    let hold2 = (0, import_react30.useRef)(), fn = (0, import_react30.useRef)(onKey);
    return fn.current = onKey, (0, import_react30.useEffect)(() => {
      let h2 = (e) => {
        disabled || e.metaKey || e.ctrlKey || e.target?.tagName === "INPUT" || (/^\d$/.test(e.key) ? (fn.current(e.key), fx("tap")) : e.key === "Backspace" && (fn.current("del"), fx("tap")));
      };
      return window.addEventListener("keydown", h2), () => window.removeEventListener("keydown", h2);
    }, [disabled]), /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "keypad grid grid-cols-3 gap-2", role: "group", "aria-label": "Teclado num\xE9rico", children: ["1", "2", "3", "4", "5", "6", "7", "8", "9", extra, "0", "del"].map((k2, i3) => k2 === "" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {}, i3) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "button",
      {
        type: "button",
        disabled,
        "aria-label": k2 === "del" ? "Borrar" : k2,
        onClick: () => {
          fx("tap"), onKey(k2);
        },
        onPointerDown: () => {
          k2 === "del" && (hold2.current = window.setTimeout(() => onKey("clear"), 550));
        },
        onPointerUp: () => window.clearTimeout(hold2.current),
        onPointerLeave: () => window.clearTimeout(hold2.current),
        className: `press grid place-items-center rounded-[18px] border font-display text-[23px] font-semibold num active:bg-lime ${compact ? "h-12" : "h-14"} ${k2 === "del" ? "border-transparent bg-transparent" : "border-ink/10 bg-white shadow-e1"}`,
        children: k2 === "del" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "del", size: 24 }) : k2
      },
      k2
    )) });
  }

