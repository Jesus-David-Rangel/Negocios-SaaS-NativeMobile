  // src/screens/Onboarding.tsx
  var import_jsx_runtime11 = __toESM(require_jsx_runtime()), SLIDES = [
    { art: "sale", tone: "var(--color-lime)", title: "Anota cada venta en segundos", text: "Escribe el valor, toca guardar y sigue atendiendo. El cuaderno ya no se pierde." },
    { art: "wallet", tone: "var(--color-sun)", title: "Mira cu\xE1nto te va quedando", text: "Lo que entra, lo que sale y c\xF3mo te pagan, claro desde el primer vistazo." },
    { art: "growth", tone: "#cfdcff", title: "Haz crecer tu tienda", text: "Ponte una meta diaria y compara cada mes con el anterior." }
  ];
  function Onboarding({ onDone }) {
    let [step, setStep] = (0, import_react32.useState)("intro"), [slide, setSlide] = (0, import_react32.useState)(0), [store, setStore] = (0, import_react32.useState)(""), [name, setName] = (0, import_react32.useState)(""), [goal, setGoal] = (0, import_react32.useState)(""), [avatar, setAvatar] = (0, import_react32.useState)(AVATARS[0]), [touched, setTouched] = (0, import_react32.useState)({}), [pin, setPin] = (0, import_react32.useState)(""), [saving, setSaving] = (0, import_react32.useState)(null), file = (0, import_react32.useRef)(null), storeErr = store.trim().length < 2 ? "Escribe el nombre de la tienda (m\xEDnimo 2 letras)." : "", nameErr = name.trim().length < 2 ? "Escribe tu nombre." : "", goalErr = goal && Number(goal) < 1e3 ? `La meta m\xEDnima es ${cop(1e3)}.` : "", restore = async (f2) => {
      if (f2)
        try {
          let d2 = parseData(JSON.parse(await f2.text()));
          if (!d2) throw new Error();
          replaceData({ ...d2, updatedAt: Date.now() }), fx("success"), toast("Copia restaurada. Entra con tu PIN.");
        } catch {
          fx("error"), toast("Ese archivo no es una copia de Negocios", { icon: "alert" });
        }
    }, finish = async (kind) => {
      setSaving(kind);
      let salt = newSalt(), owner = { id: uid(), name: name.trim(), role: "owner", salt, pin: await hashPin(pin, salt), avatar, tutorialDone: !1 }, data2 = { v: 1, storeId: uid(), updatedAt: Date.now(), storeName: store.trim(), dailyGoal: Number(goal || 0), users: [owner], categories: CATEGORIES, prefs: PREFS, tx: kind === "demo" ? demoTx(owner.id) : [] };
      fx("success"), onDone(owner.id), replaceData(data2);
    }, back = () => setStep(step === "seed" || step === "confirm" ? "pin" : step === "pin" ? "store" : "intro"), s2 = SLIDES[slide];
    return step === "intro" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "safe-t safe-b flex h-full flex-col px-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center justify-between py-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "flex items-center gap-2 font-display text-[19px] font-bold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "grid size-9 place-items-center rounded-full border border-ink/25 bg-lime", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "store", size: 18 }) }),
          "Negocios"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { variant: "ghost", size: "sm", onClick: () => setStep("store"), children: "Saltar" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "relative min-h-0 flex-1", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AnimatePresence, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        motion.div,
        {
          className: "flex h-full cursor-grab flex-col justify-center",
          initial: { opacity: 0, x: 60 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -60 },
          transition: { type: "spring", stiffness: 300, damping: 32 },
          drag: "x",
          dragConstraints: { left: 0, right: 0 },
          dragElastic: 0.4,
          onDragEnd: (_2, i3) => {
            i3.offset.x < -60 && setSlide(Math.min(2, slide + 1)), i3.offset.x > 60 && setSlide(Math.max(0, slide - 1));
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FolderCard, { fill: s2.tone, split: 0.42, className: "mx-auto w-full max-w-[360px]", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "pointer-events-none px-6 pb-4 pt-16", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "mx-auto aspect-[4/3] max-h-[34dvh] w-full", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Art, { name: s2.art }) }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { className: "mt-7 font-display text-[31px] font-semibold leading-[1.1] tracking-tight", children: s2.title }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mt-2.5 max-w-[330px] text-[15.5px] leading-relaxed text-ink-2", children: s2.text })
          ]
        },
        slide
      ) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "mb-4 flex gap-1.5", children: SLIDES.map((_2, i3) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "aria-label": `Ver paso ${i3 + 1}`, "aria-current": i3 === slide, onClick: () => setSlide(i3), className: `h-2 rounded-full transition-all ${i3 === slide ? "w-7 bg-ink" : "w-2 bg-ink/20"}` }, i3)) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { className: "w-full", variant: slide === 2 ? "lime" : "night", onClick: () => slide < 2 ? setSlide(slide + 1) : setStep("store"), children: slide < 2 ? "Siguiente" : "Crear mi tienda" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { variant: "ghost", size: "sm", className: "mt-2 self-center", icon: "upload", onClick: () => file.current?.click(), children: "Restaurar una copia de seguridad" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { ref: file, type: "file", accept: ".json,application/json", className: "hidden", onChange: (e) => {
        restore(e.target.files?.[0]), e.target.value = "";
      } })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "safe-t safe-b flex h-full flex-col px-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex items-center gap-3 py-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconButton, { icon: "left", label: "Atr\xE1s", onClick: back }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex flex-1 gap-1.5", "aria-label": `Paso ${step === "store" ? 1 : step === "seed" ? 3 : 2} de 3`, children: [1, 2, 3].map((i3) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: `h-1.5 flex-1 rounded-full transition-colors ${i3 <= (step === "store" ? 1 : step === "seed" ? 3 : 2) ? "bg-ink" : "bg-ink/15"}` }, i3)) })
      ] }),
      step === "store" && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { className: "flex min-h-0 flex-1 flex-col", noValidate: !0, onSubmit: (e) => {
        e.preventDefault(), setTouched({ store: !0, name: !0, goal: !0 }), !storeErr && !nameErr && !goalErr ? setStep("pin") : fx("error");
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "scroll min-h-0 flex-1 pb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { className: "mt-3 font-display text-[30px] font-semibold leading-tight tracking-tight", children: "Cu\xE9ntanos de tu tienda" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mb-5 mt-1.5 text-[14.5px] text-ink-2", children: "Podr\xE1s cambiar todo esto despu\xE9s." }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "Nombre de la tienda", error: touched.store ? storeErr : "", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { className: "field", placeholder: "Ej. Tienda La Esquina", maxLength: 40, value: store, onChange: (e) => setStore(e.target.value), onBlur: () => store && setTouched((t2) => ({ ...t2, store: !0 })) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "Tu nombre", error: touched.name ? nameErr : "", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { className: "field", placeholder: "Ej. Marta Rojas", maxLength: 30, value: name, onChange: (e) => setName(e.target.value), onBlur: () => name && setTouched((t2) => ({ ...t2, name: !0 })) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "Meta de venta diaria (opcional)", error: goalErr, hint: "Te mostraremos cu\xE1nto falta cada d\xEDa.", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { className: "field num", inputMode: "numeric", placeholder: "$ 300.000", value: goal ? cop(Number(goal)) : "", onChange: (e) => setGoal(onlyDigits(e.target.value)) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mb-2 mt-2 text-[13.5px] font-semibold text-ink-2", children: "Elige tu avatar" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AvatarPicker, { value: avatar, onChange: setAvatar })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { type: "submit", className: "w-full shrink-0", children: "Continuar" })
      ] }),
      (step === "pin" || step === "confirm") && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "scroll flex min-h-0 flex-1 flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "grid size-16 place-items-center rounded-[24px] border border-ink/20 bg-sun", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "lock", size: 28 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { className: "mt-4 font-display text-[28px] font-semibold tracking-tight", children: step === "pin" ? "Crea tu PIN" : "Repite tu PIN" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mb-5 mt-1 max-w-[290px] text-[14.5px] text-ink-2", children: step === "pin" ? "Cuatro n\xFAmeros para que nadie m\xE1s abra tu caja." : "As\xED confirmamos que qued\xF3 bien." }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(PinPad, { onComplete: async (v2) => {
          if (step === "pin") {
            if (/^(\d)\1{3}$/.test(v2) || v2 === "1234") return "Ese PIN es muy f\xE1cil de adivinar.";
            setPin(v2), setStep("confirm");
          } else if (v2 === pin)
            fx("success"), setStep("seed");
          else return "No coincide con el primero. Intenta otra vez.";
        } }, step)
      ] }),
      step === "seed" && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "scroll flex min-h-0 flex-1 flex-col justify-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "mx-auto aspect-[4/3] w-56", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Art, { name: "sample" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("h1", { className: "mt-4 text-center font-display text-[28px] font-semibold tracking-tight", children: [
            "Todo listo, ",
            name.trim().split(" ")[0]
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mx-auto mt-1.5 max-w-[310px] text-center text-[14.5px] leading-relaxed text-ink-2", children: "Puedes empezar en blanco, o con movimientos de ejemplo para recorrer la app y borrarlos cuando quieras." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { className: "w-full", icon: "plus", loading: saving === "empty", disabled: !!saving, onClick: () => finish("empty"), children: "Empezar en blanco" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Button, { className: "mt-2.5 w-full", variant: "outline", icon: "sparkles", loading: saving === "demo", disabled: !!saving, onClick: () => finish("demo"), children: "Explorar con datos de ejemplo" })
      ] })
    ] });
  }
  function AvatarPicker({ value, onChange }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "grid grid-cols-4 justify-items-center gap-2.5", role: "radiogroup", "aria-label": "Avatar", children: AVATARS.map((a2, i3) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": value === a2,
        "aria-label": `Avatar ${i3 + 1}`,
        onClick: () => {
          fx("tap"), onChange(a2);
        },
        className: `press rounded-full p-1 ${value === a2 ? "bg-ink" : "bg-transparent"}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Avatar, { seed: a2, size: 58 })
      },
      a2
    )) });
  }

