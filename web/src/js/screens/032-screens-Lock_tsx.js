  // src/screens/Lock.tsx
  var import_react33 = __toESM(require_react());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime()), LOCK = "mostrador:intentos", readLock = () => {
    try {
      return JSON.parse(localStorage.getItem(LOCK) || "{}");
    } catch {
      return {};
    }
  }, memLock = readLock(), writeLock = (v2) => {
    memLock = v2;
    try {
      localStorage.setItem(LOCK, JSON.stringify(v2));
    } catch {
    }
  };
  function Lock2({ onUnlock, initial }) {
    let data2 = useData(), [id3, setId] = (0, import_react33.useState)(() => data2.users.some((u2) => u2.id === initial) ? initial : data2.users[0].id), [now2, setNow2] = (0, import_react33.useState)(Date.now()), [forgot, setForgot] = (0, import_react33.useState)(!1), user = data2.users.find((u2) => u2.id === id3) ?? data2.users[0], wait2 = Math.ceil(((memLock.until ?? 0) - now2) / 1e3);
    (0, import_react33.useEffect)(() => {
      if (wait2 > 0) {
        let t2 = window.setTimeout(() => setNow2(Date.now()), 500);
        return () => window.clearTimeout(t2);
      }
    }, [wait2, now2]);
    let check2 = async (pin) => {
      if (await hashPin(pin, user.salt) === user.pin) {
        writeLock({}), fx("success"), onUnlock(user.id);
        return;
      }
      let fails = (memLock.fails ?? 0) + 1;
      return fails >= 5 ? (writeLock({ fails: 0, until: Date.now() + 3e4 }), setNow2(Date.now()), "Demasiados intentos") : (writeLock({ fails }), `PIN incorrecto. Te quedan ${5 - fails} intentos.`);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "scroll safe-t safe-b flex h-full flex-col items-center px-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "mt-4 flex items-center gap-2 text-[13.5px] font-semibold text-ink-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon2, { name: "store", size: 17 }),
        data2.storeName
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col items-center justify-center py-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Avatar, { seed: user.avatar, size: 96, className: "shadow-e2" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h1", { className: "mt-3 text-center font-display text-[26px] font-semibold tracking-tight", children: [
          "Hola, ",
          user.name.split(" ")[0]
        ] }),
        data2.users.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "mt-3 flex max-w-full flex-wrap justify-center gap-2", role: "radiogroup", "aria-label": "\xBFQui\xE9n eres?", children: data2.users.map((u2) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": u2.id === id3,
            onClick: () => {
              fx("tap"), setId(u2.id);
            },
            className: `press flex items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 text-[13px] font-semibold ${u2.id === id3 ? "border-night bg-night text-white" : "border-ink/15 bg-white"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Avatar, { seed: u2.avatar, size: 28 }),
              u2.name.split(" ")[0]
            ]
          },
          u2.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(PinPad, { onComplete: check2, disabled: wait2 > 0, message: wait2 > 0 ? `Espera ${wait2} s para volver a intentar` : "Escribe tu PIN" }, id3),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Button, { variant: "ghost", size: "sm", className: "mt-2", onClick: () => setForgot(!0), children: "Olvid\xE9 mi PIN" }),
      user.role === "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        Dialog,
        {
          open: forgot,
          onClose: () => setForgot(!1),
          tone: "lime",
          icon: "info",
          title: "Pide ayuda al due\xF1o",
          confirm: "Entendido",
          onConfirm: () => {
          },
          body: "El due\xF1o puede ponerte un PIN nuevo en Tienda, en la secci\xF3n Usuarios."
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        Dialog,
        {
          open: forgot,
          onClose: () => setForgot(!1),
          title: "Empezar de nuevo",
          confirm: "Borrar todo",
          requireWord: "BORRAR",
          body: "El PIN no se puede recuperar. Solo puedes borrar la tienda completa, con sus movimientos, y despu\xE9s restaurar una copia de seguridad si tienes una.",
          onConfirm: () => {
            writeLock({}), replaceData(null), fx("remove");
          }
        }
      )
    ] });
  }

