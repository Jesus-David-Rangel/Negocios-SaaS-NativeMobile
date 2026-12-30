  // src/screens/TxDetail.tsx
  var import_react41 = __toESM(require_react());
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  function TxDetail({ id: id3, user, onClose, onRegister }) {
    let data2 = useData(), [confirm, setConfirm] = (0, import_react41.useState)(null), tx = data2.tx.find((t2) => t2.id === id3), linked = !!(tx && (tx.saleId || tx.clientId)), can = !!tx && !tx.saleId && (user.role === "owner" || tx.userId === user.id && tx.date === isoDate()), c2 = tx && catOf(data2.categories, tx.cat, tx.type);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Sheet, { open: !!tx, onClose, title: "Detalle", children: tx && c2 && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "flex flex-col items-center pb-4 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: `grid size-16 place-items-center rounded-[24px] border border-ink/12 ${tx.type === "in" ? "bg-lime" : "bg-night text-white"}`, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon2, { name: c2.icon, size: 28 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "num mt-3 font-display text-[40px] font-semibold leading-none", children: signed(tx.amount, tx.type) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { className: "mt-1.5 text-[14px] text-ink-2", children: [
            c2.name,
            ", ",
            tx.type === "in" ? "ingreso" : "egreso",
            tx.demo ? " de ejemplo" : ""
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("dl", { className: "m-0 overflow-hidden rounded-[24px] border border-ink/10 bg-white", children: [["Fecha", dayLabel(tx.date)], ["Hora", time12(tx.time)], ["Medio de pago", methodOf(tx.method).name], ["Anotado por", data2.users.find((u2) => u2.id === tx.userId)?.name ?? "Usuario eliminado"], ["Nota", tx.note || "Sin nota"]].map(([k2, v2], i3) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: `flex justify-between gap-4 px-5 py-3.5 text-[14.5px] ${i3 ? "border-t border-ink/8" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("dt", { className: "text-ink-3", children: k2 }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("dd", { className: "m-0 min-w-0 break-words text-right font-semibold", children: v2 })
        ] }, k2)) }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "mt-4 grid grid-cols-3 gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Button, { variant: "outline", size: "md", icon: "edit", disabled: !can || linked, onClick: () => {
            onClose(), onRegister({ type: tx.type, edit: tx });
          }, children: "Editar" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Button, { variant: "outline", size: "md", icon: "copy", disabled: linked, onClick: () => {
            onClose(), onRegister({ type: tx.type, copy: tx });
          }, children: "Repetir" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Button, { variant: "outline", size: "md", icon: "trash", disabled: !can, className: "!text-danger", onClick: () => setConfirm(tx), children: "Borrar" })
        ] }),
        !can && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "mt-3 text-center text-[12.5px] text-ink-3", children: tx.saleId ? "Viene de una venta: an\xFAlala en Ventas, Historial." : "Solo el due\xF1o puede cambiar este movimiento." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        Dialog,
        {
          open: !!confirm,
          onClose: () => setConfirm(null),
          icon: "trash",
          title: "\xBFBorrar este movimiento?",
          confirm: "Borrar",
          body: confirm ? `${catOf(data2.categories, confirm.cat, confirm.type).name} por ${signed(confirm.amount, confirm.type)}. Tendr\xE1s unos segundos para deshacerlo.` : "",
          onConfirm: () => {
            let old = confirm;
            onClose(), actions.removeTx(old.id), fx("remove"), toast("Movimiento borrado", { icon: "trash", action: { label: "Deshacer", run: () => {
              actions.addTx(old), fx("success");
            } } });
          }
        }
      )
    ] });
  }

