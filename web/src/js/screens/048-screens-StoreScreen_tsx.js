  // src/screens/StoreScreen.tsx
  var import_jsx_runtime19 = __toESM(require_jsx_runtime()), CAT_ICONS = ["tag", "store", "package", "truck", "house", "zap", "users", "car", "bike", "smartphone", "coins", "wallet", "receipt", "notebook", "sparkles"];
  function Row2({ icon, title, sub, onClick, end }) {
    let body = /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "grid size-10 shrink-0 place-items-center rounded-2xl border border-ink/8 bg-mist", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon2, { name: icon, size: 19 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "block text-[14.5px] font-semibold", children: title }),
        sub && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "block text-[12.5px] leading-snug text-ink-3", children: sub })
      ] }),
      end ?? (onClick && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon2, { name: "right", size: 18, className: "shrink-0 text-ink-3" }))
    ] }), cls = "flex min-h-[62px] w-full items-center gap-3 px-4 py-2.5 text-left";
    return onClick ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: `${cls} transition-colors hover:bg-paper active:bg-mist`, onClick: () => {
      fx("tap"), onClick();
    }, children: body }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: cls, children: body });
  }
  var Group = ({ title, children }) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "mt-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", { className: "mb-2 px-1 font-display text-[18px] font-semibold", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "divide-y divide-ink/8 overflow-hidden rounded-[26px] border border-ink/12 bg-white shadow-e1", children })
  ] });
  function StoreScreen({ user, openStore, onStoreOpened, onLock, onTour }) {
    let data2 = useData(), cloud = useCloud(), owner = user.role === "owner", [panel, setPanel] = (0, import_react39.useState)(null), [ask, setAsk] = (0, import_react39.useState)(null), [catType, setCatType] = (0, import_react39.useState)("in"), [busy, setBusy] = (0, import_react39.useState)(""), file = (0, import_react39.useRef)(null), p2 = data2.prefs;
    (0, import_react39.useEffect)(() => {
      openStore && (owner && setPanel("store"), onStoreOpened());
    }, [openStore]);
    let hasDemo = data2.tx.some((t2) => t2.demo), cloudText = cloud === "synced" ? "Guardado en este dispositivo y en tu copia privada en la nube" : cloud === "saving" || cloud === "connecting" ? "Sincronizando\u2026" : cloud === "conflict" ? "En la nube hay otra tienda. Este dispositivo guarda la suya sin tocarla." : cloud === "error" ? "La nube no respondi\xF3. Sigue guardado en este dispositivo." : storageOk ? "Guardado solo en este dispositivo" : "Este navegador no deja guardar: descarga una copia antes de salir.", restore = async (f2) => {
      if (!f2) return;
      let parsed = null;
      try {
        parsed = parseData(JSON.parse(await f2.text()));
      } catch {
      }
      if (!parsed) {
        fx("error"), toast("Ese archivo no es una copia de Negocios", { icon: "alert" });
        return;
      }
      let d2 = parsed;
      setAsk({
        title: "\xBFRestaurar esta copia?",
        icon: "upload",
        confirm: "Restaurar",
        body: `"${d2.storeName}" con ${d2.tx.length} movimientos. Reemplaza todo lo que hay ahora, incluidos usuarios y PIN.`,
        run: () => {
          replaceData({ ...d2, updatedAt: Date.now() }), fx("success"), toast("Copia restaurada"), onLock();
        }
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "px-5 pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("header", { className: "safe-t", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h1", { className: "py-2 font-display text-[30px] font-semibold tracking-tight", children: "Tienda" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex items-center gap-4 rounded-[28px] border border-ink/25 bg-lime p-4 shadow-e2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Avatar, { seed: user.avatar, size: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "truncate font-display text-[21px] font-semibold leading-tight", children: user.name }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", { className: "truncate text-[13px]", children: [
            owner ? "Due\xF1o" : "Cajero",
            " de ",
            data2.storeName
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { variant: "night", size: "sm", icon: "lock", onClick: onLock, children: "Salir" })
      ] }),
      owner && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Group, { title: "Mi tienda", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "store", title: data2.storeName, sub: data2.dailyGoal ? `Meta diaria de ${cop(data2.dailyGoal)}` : "Sin meta diaria", onClick: () => setPanel("store") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Usuarios", children: [
          data2.users.map((u2) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", onClick: () => {
            fx("tap"), setPanel({ user: u2 });
          }, className: "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-paper active:bg-mist", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Avatar, { seed: u2.avatar, size: 40 }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "block truncate text-[14.5px] font-semibold", children: [
                u2.name,
                u2.id === user.id ? " (t\xFA)" : ""
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "block text-[12.5px] text-ink-3", children: u2.role === "owner" ? "Due\xF1o: ve y cambia todo" : "Cajero: anota y ve el d\xEDa" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon2, { name: "right", size: 18, className: "text-ink-3" })
          ] }, u2.id)),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "userPlus", title: "Agregar usuario", onClick: () => setPanel({ user: "new" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Categor\xEDas", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "p-3", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Segmented, { label: "Tipo de categor\xEDa", value: catType, onChange: setCatType, options: [{ value: "in", label: "De ingresos" }, { value: "out", label: "De egresos" }] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-wrap gap-2 p-3", children: [
            data2.categories.filter((c2) => c2.type === catType).map((c2) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Chip, { icon: c2.archived ? "eyeOff" : c2.icon, onClick: () => setPanel({ cat: c2 }), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: c2.archived ? "line-through opacity-60" : "", children: c2.name }) }, c2.id)),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Chip, { icon: "plus", onClick: () => setPanel({ cat: "new" }), children: "Nueva" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Apariencia", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "px-4 py-3.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("label", { htmlFor: "glass", className: "text-[14.5px] font-semibold", children: "Intensidad del vidrio" }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "num text-[13px] text-ink-3", children: [
              p2.glass,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-[12.5px] text-ink-3", children: "Cambia la transparencia de la barra de navegaci\xF3n." }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "relative mt-3 overflow-hidden rounded-[20px] border border-ink/10 p-3", style: { background: "repeating-linear-gradient(115deg,#b9f041 0 22px,#ffe01f 22px 44px,#3a63c8 44px 66px)" }, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "glass rounded-full py-2 text-center text-[13px] font-semibold", children: "Vista previa" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { id: "glass", type: "range", min: 0, max: 100, step: 5, value: p2.glass, onChange: (e) => actions.setPrefs({ glass: Number(e.target.value) }), className: "mt-3 w-full" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex justify-between text-[11.5px] text-ink-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: "Te\xF1ido" }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: "Cristalino" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "eyeOff", title: "Ocultar cifras", sub: "Para atender sin que se vean los totales", end: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Switch, { label: "Ocultar cifras", on: p2.hideAmounts, onChange: (v2) => actions.setPrefs({ hideAmounts: v2 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "motion", title: "Reducir animaciones", end: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Switch, { label: "Reducir animaciones", on: p2.reduceMotion, onChange: (v2) => actions.setPrefs({ reduceMotion: v2 }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Sonido y respuesta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "sound", title: "Sonidos", sub: "Suaves, al guardar y al tocar", end: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Switch, { label: "Sonidos", on: p2.sound, onChange: (v2) => actions.setPrefs({ sound: v2 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "vibrate", title: "Vibraci\xF3n", sub: "En los tel\xE9fonos que la permiten", end: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Switch, { label: "Vibraci\xF3n", on: p2.haptics, onChange: (v2) => actions.setPrefs({ haptics: v2 }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Seguridad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "lock", title: "Cambiar mi PIN", onClick: () => setPanel("pin") }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "px-4 py-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", { className: "mb-2 flex items-center gap-2 text-[14.5px] font-semibold", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon2, { name: "timer", size: 18 }),
            "Bloquear si no la uso"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Segmented, { label: "Bloqueo autom\xE1tico", value: String(p2.autoLockMin), onChange: (v2) => actions.setPrefs({ autoLockMin: Number(v2) }), options: [{ value: "1", label: "1 min" }, { value: "5", label: "5 min" }, { value: "15", label: "15 min" }, { value: "0", label: "Nunca" }] })
        ] })
      ] }),
      owner && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Mis datos", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: cloud === "synced" || cloud === "saving" ? "cloud" : "cloudOff", title: "Guardado autom\xE1tico", sub: cloudText }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "download", title: "Descargar movimientos (CSV)", sub: "Para abrir en Excel u otra hoja de c\xE1lculo", onClick: () => {
          exportCsv(data2);
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "layers", title: "Descargar copia de seguridad", sub: busy === "backup" ? "Preparando\u2026" : "Guarda todo en un archivo", onClick: async () => {
          setBusy("backup");
          let r = await saveFile(`mostrador-copia-${isoDate()}.json`, JSON.stringify(data2), "application/json");
          setBusy(""), r === "saved" && (fx("success"), toast("Copia de seguridad generada", { icon: "download" })), r === "unavailable" && (fx("error"), toast("Esta vista no permite descargar archivos", { icon: "alert" }));
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "upload", title: "Restaurar una copia", onClick: () => file.current?.click() }),
        hasDemo ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "sparkles", title: "Borrar datos de ejemplo", onClick: () => setAsk({ title: "\xBFBorrar los datos de ejemplo?", body: "Lo que t\xFA anotaste se queda.", confirm: "Borrar", run: () => {
          update((d2) => ({ tx: d2.tx.filter((t2) => !t2.demo) })), toast("Datos de ejemplo borrados", { icon: "trash" });
        } }) }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "sparkles", title: "Cargar datos de ejemplo", sub: "Se marcan aparte y se borran en un toque", onClick: () => {
          update((d2) => ({ tx: [...d2.tx, ...demoTx(user.id)] })), fx("success"), toast("Datos de ejemplo cargados");
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "trash", title: "Borrar la tienda completa", sub: "Movimientos, usuarios y ajustes", onClick: () => setAsk({ title: "\xBFBorrar todo?", body: "No se puede deshacer. Descarga antes una copia de seguridad.", confirm: "Borrar todo", word: "BORRAR", run: () => {
          replaceData(null), fx("remove");
        } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { ref: file, type: "file", accept: ".json,application/json", className: "hidden", onChange: (e) => {
          restore(e.target.files?.[0]), e.target.value = "";
        } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Group, { title: "Ayuda", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "learn", title: "Repetir el recorrido", onClick: onTour }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Row2, { icon: "palette", title: "Sistema de dise\xF1o", sub: "Colores, tipograf\xEDa, componentes y estados", onClick: () => setPanel("design") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(StoreSheet, { open: panel === "store", onClose: () => setPanel(null) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PinSheet, { open: panel === "pin", user, onClose: () => setPanel(null) }),
      nzh("p", { className: "ncredit" }, "Hecho con ", nzh("svg", { viewBox: "0 0 24 24", width: 13, height: 13, role: "img", "aria-label": "amor" }, nzh("path", { fill: "#d92d3a", d: "M12 21s-8-5.2-9.6-11C1.3 6 4 3 7.3 3c2 0 3.7 1.1 4.7 2.8C13 4.1 14.7 3 16.7 3 20 3 22.700 6 21.6 10 20 15.800 12 21 12 21z" })), " por el ingeniero Jesús David Rangel"),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(UserSheet, { target: typeof panel == "object" && panel && "user" in panel ? panel.user : null, me: user, onClose: () => setPanel(null), ask: setAsk }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(CategorySheet, { target: typeof panel == "object" && panel && "cat" in panel ? panel.cat : null, type: catType, onClose: () => setPanel(null) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(DesignSystem, { open: panel === "design", onClose: () => setPanel(null) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dialog, { open: !!ask, onClose: () => setAsk(null), title: ask?.title ?? "", body: ask?.body, confirm: ask?.confirm ?? "", requireWord: ask?.word, icon: ask?.icon ?? "trash", onConfirm: () => ask?.run() })
    ] });
  }
  function StoreSheet({ open: open2, onClose }) {
    let data2 = useData(), [name, setName] = (0, import_react39.useState)(""), [goal, setGoal] = (0, import_react39.useState)(""), [biz, setBiz] = (0, import_react39.useState)({});
    (0, import_react39.useEffect)(() => {
      open2 && (setBiz(data2.biz || {}), setName(data2.storeName), setGoal(data2.dailyGoal ? String(data2.dailyGoal) : ""));
    }, [open2]);
    let nameErr = name.trim().length < 2 ? "M\xEDnimo 2 letras." : "", goalErr = goal && Number(goal) < 1e3 ? `La meta m\xEDnima es ${cop(1e3)}.` : "";
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Sheet, { open: open2, onClose, title: "Mi tienda", footer: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { className: "w-full", disabled: !!(nameErr || goalErr), onClick: () => {
      update(() => ({ storeName: name.trim(), dailyGoal: Number(goal || 0), biz })), fx("success"), toast("Cambios guardados"), onClose();
    }, children: "Guardar cambios" }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "Nombre de la tienda", error: nameErr, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { className: "field", maxLength: 40, value: name, onChange: (e) => setName(e.target.value) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "Meta de venta diaria", error: goalErr, hint: "D\xE9jala vac\xEDa si no quieres meta.", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { className: "field num", inputMode: "numeric", placeholder: "$ 300.000", value: goal ? cop(Number(goal)) : "", onChange: (e) => setGoal(onlyDigits(e.target.value)) }) }),
      ...[["nit", "NIT o documento (opcional)"], ["address", "Dirección (opcional)"], ["phone", "Teléfono (opcional)"]].map(([k, label]) => nzh(Field, { key: k, label }, nzh("input", { className: "field", maxLength: k === "address" ? 80 : 30, value: biz[k] || "", onChange: (e) => setBiz({ ...biz, [k]: e.target.value }) })))
    ] });
  }
  var pinError = (v2) => v2 ? v2.length < 4 ? "Deben ser 4 n\xFAmeros." : /^(\d)\1{3}$/.test(v2) || v2 === "1234" ? "Muy f\xE1cil de adivinar." : "" : "", PinInput = (p2) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { className: "field num text-center !text-[22px] tracking-[0.6em]", type: "password", inputMode: "numeric", autoComplete: "off", maxLength: 4, placeholder: "\u2022\u2022\u2022\u2022", ...p2 }), digits4 = (v2) => v2.replace(/\D/g, "").slice(0, 4);
  function PinSheet({ open: open2, user, onClose }) {
    let [a2, setA] = (0, import_react39.useState)(""), [b2, setB] = (0, import_react39.useState)(""), [c2, setC] = (0, import_react39.useState)(""), [wrong, setWrong] = (0, import_react39.useState)(!1), [busy, setBusy] = (0, import_react39.useState)(!1);
    (0, import_react39.useEffect)(() => {
      setA(""), setB(""), setC(""), setWrong(!1), setBusy(!1);
    }, [open2]);
    let match = c2.length === 4 && c2 !== b2 ? "No coincide." : "", ok = a2.length === 4 && b2.length === 4 && !pinError(b2) && c2 === b2;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Sheet, { open: open2, onClose, title: "Cambiar mi PIN", footer: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { className: "w-full", disabled: !ok, loading: busy, onClick: async () => {
      if (setBusy(!0), await hashPin(a2, user.salt) !== user.pin) {
        setWrong(!0), setBusy(!1), fx("error");
        return;
      }
      let salt = newSalt();
      actions.saveUser({ ...user, salt, pin: await hashPin(b2, salt) }), fx("success"), toast("PIN cambiado"), onClose();
    }, children: "Cambiar PIN" }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "PIN actual", error: wrong ? "El PIN actual no es correcto." : "", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PinInput, { value: a2, onChange: (e) => {
        setA(digits4(e.target.value)), setWrong(!1);
      } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "PIN nuevo", error: pinError(b2), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PinInput, { value: b2, onChange: (e) => setB(digits4(e.target.value)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "Repite el PIN nuevo", error: match, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PinInput, { value: c2, onChange: (e) => setC(digits4(e.target.value)) }) })
    ] });
  }
  function UserSheet({ target, me: me2, onClose, ask }) {
    let data2 = useData(), editing = target && target !== "new" ? target : null, [name, setName] = (0, import_react39.useState)(""), [role, setRole] = (0, import_react39.useState)("cashier"), [avatar, setAvatar] = (0, import_react39.useState)("julian"), [pin, setPin] = (0, import_react39.useState)(""), [busy, setBusy] = (0, import_react39.useState)(!1);
    (0, import_react39.useEffect)(() => {
      target && (setName(editing?.name ?? ""), setRole(editing?.role ?? "cashier"), setAvatar(editing?.avatar ?? "julian"), setPin(""), setBusy(!1));
    }, [target]);
    let dup = data2.users.some((u2) => u2.id !== editing?.id && u2.name.trim().toLowerCase() === name.trim().toLowerCase()), nameErr = name && name.trim().length < 2 ? "M\xEDnimo 2 letras." : dup ? "Ya hay un usuario con ese nombre." : "", ok = name.trim().length >= 2 && !dup && !pinError(pin) && (editing || pin.length === 4), save = async () => {
      setBusy(!0);
      let salt = pin ? newSalt() : editing.salt;
      actions.saveUser({ id: editing?.id ?? uid(), name: name.trim(), role, avatar, salt, pin: pin ? await hashPin(pin, salt) : editing.pin, tutorialDone: editing?.tutorialDone ?? !1 }), fx("success"), toast(editing ? "Usuario actualizado" : "Usuario agregado"), onClose();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Sheet, { open: !!target, onClose, title: editing ? "Editar usuario" : "Nuevo usuario", footer: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex gap-2.5", children: [
      editing && editing.id !== me2.id && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { variant: "outline", icon: "trash", className: "!text-danger", onClick: () => {
        onClose(), ask({ title: `\xBFQuitar a ${editing.name}?`, body: "Sus movimientos se conservan.", confirm: "Quitar", run: () => {
          actions.removeUser(editing.id), fx("remove"), toast("Usuario eliminado", { icon: "trash" });
        } });
      }, children: "Quitar" }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { className: "flex-1", disabled: !ok, loading: busy, onClick: save, children: editing ? "Guardar cambios" : "Agregar usuario" })
    ] }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "Nombre", error: nameErr, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { className: "field", maxLength: 30, value: name, onChange: (e) => setName(e.target.value) }) }),
      editing?.id !== me2.id && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "mb-1.5 text-[13.5px] font-semibold text-ink-2", children: "Permisos" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Segmented, { label: "Permisos", value: role, onChange: setRole, options: [{ value: "cashier", label: "Cajero" }, { value: "owner", label: "Due\xF1o" }] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "mt-1.5 text-[12.5px] text-ink-3", children: role === "cashier" ? "Anota movimientos y ve solo los de hoy." : "Ve informes, usuarios, ajustes y todo el historial." })
      ] }),
      editing?.id !== me2.id && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: editing ? "PIN nuevo (opcional)" : "PIN de 4 d\xEDgitos", error: pinError(pin), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PinInput, { value: pin, onChange: (e) => setPin(digits4(e.target.value)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "mb-2 text-[13.5px] font-semibold text-ink-2", children: "Avatar" }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AvatarPicker, { value: avatar, onChange: setAvatar })
    ] });
  }
  function CategorySheet({ target, type, onClose }) {
    let data2 = useData(), editing = target && target !== "new" ? target : null, [name, setName] = (0, import_react39.useState)(""), [icon, setIcon] = (0, import_react39.useState)("tag");
    (0, import_react39.useEffect)(() => {
      target && (setName(editing?.name ?? ""), setIcon(editing?.icon ?? "tag"));
    }, [target]);
    let t2 = editing?.type ?? type, dup = data2.categories.some((c2) => c2.type === t2 && c2.id !== editing?.id && c2.name.toLowerCase() === name.trim().toLowerCase()), err2 = dup ? "Ya existe esa categor\xEDa." : name && name.trim().length < 2 ? "M\xEDnimo 2 letras." : "", lastActive = !!editing && !editing.archived && data2.categories.filter((c2) => c2.type === t2 && !c2.archived).length === 1;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Sheet, { open: !!target, onClose, title: editing ? "Editar categor\xEDa" : `Nueva categor\xEDa de ${t2 === "in" ? "ingreso" : "egreso"}`, footer: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex gap-2.5", children: [
      editing && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { variant: "outline", icon: editing.archived ? "eye" : "eyeOff", disabled: lastActive, onClick: () => {
        actions.saveCategory({ ...editing, archived: !editing.archived }), toast(editing.archived ? "Categor\xEDa visible" : "Categor\xEDa oculta"), onClose();
      }, children: editing.archived ? "Mostrar" : "Ocultar" }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { className: "flex-1", disabled: name.trim().length < 2 || dup, onClick: () => {
        actions.saveCategory({ id: editing?.id ?? uid(), type: t2, name: name.trim(), icon, archived: editing?.archived }), fx("success"), toast("Categor\xEDa guardada"), onClose();
      }, children: "Guardar" })
    ] }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Field, { label: "Nombre", error: err2, hint: "Ocultarla no borra los movimientos que ya la usan.", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("input", { className: "field", maxLength: 20, value: name, onChange: (e) => setName(e.target.value) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "grid grid-cols-5 gap-2", role: "radiogroup", "aria-label": "Icono", children: CAT_ICONS.map((i3) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", role: "radio", "aria-checked": icon === i3, "aria-label": i3, onClick: () => {
        fx("tap"), setIcon(i3);
      }, className: `press grid h-14 place-items-center rounded-2xl border ${icon === i3 ? "border-night bg-night text-white" : "border-ink/12 bg-white"}`, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon2, { name: i3 }) }, i3)) })
    ] });
  }

