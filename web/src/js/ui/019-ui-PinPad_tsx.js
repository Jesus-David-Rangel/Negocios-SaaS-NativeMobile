  // src/ui/PinPad.tsx
  var import_react31 = __toESM(require_react());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  function PinPad({ onComplete, disabled, message }) {
    let [pin, setPin] = (0, import_react31.useState)(""), [error, setError] = (0, import_react31.useState)(""), [state, setState] = (0, import_react31.useState)("idle"), shake = useAnimationControls(), alive = (0, import_react31.useRef)(!0);
    (0, import_react31.useEffect)(() => (alive.current = !0, () => {
      alive.current = !1;
    }), []);
    let ref = (0, import_react31.useRef)(""), key = (k2) => {
      if (state !== "idle" || disabled) return;
      setError("");
      let cur = ref.current, next = k2 === "clear" ? "" : k2 === "del" ? cur.slice(0, -1) : cur.length < 4 ? cur + k2 : cur;
      ref.current = next, setPin(next), next.length === 4 && cur.length === 3 && (setState("busy"), window.setTimeout(async () => {
        let err2 = await onComplete(next).catch(() => "No se pudo comprobar. Intenta otra vez.");
        alive.current && (err2 && (fx("error"), shake.start({ x: [0, -14, 14, -9, 9, 0], transition: { duration: 0.4 } }), setError(err2)), ref.current = "", setPin(""), setState("idle"));
      }, 120));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "w-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(motion.div, { animate: shake, className: "flex justify-center gap-4 py-2", role: "status", "aria-label": `${pin.length} de 4 d\xEDgitos`, children: [0, 1, 2, 3].map((i3) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        motion.span,
        {
          initial: !1,
          animate: { scale: i3 < pin.length ? [1, 1.35, 1] : 1 },
          transition: { duration: 0.22 },
          className: `size-4 rounded-full border ${error ? "border-danger bg-danger-soft" : i3 < pin.length ? "border-ink bg-ink" : "border-ink/35 bg-white"} ${state === "busy" ? "opacity-50" : ""}`
        },
        i3
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: `mb-3 flex min-h-6 items-center justify-center gap-1.5 text-center text-[13px] font-semibold ${error ? "text-danger" : "text-ink-3"}`, "aria-live": "assertive", children: [
        error && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon2, { name: "alert", size: 15 }),
        error || (state === "busy" ? "Comprobando\u2026" : message)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "mx-auto max-w-[300px]", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Keypad, { extra: "", onKey: key, disabled }) })
    ] });
  }

