  // src/screens/ReportSheet.tsx
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  function ReportSheet({ open: open2, onClose, user, month }) {
    let data2 = useData(), today = isoDate(), [kind, setKind] = (0, import_react36.useState)("day"), [day, setDay] = (0, import_react36.useState)(today), [ym, setYm] = (0, import_react36.useState)(month), [detail, setDetail] = (0, import_react36.useState)(!0), [busy, setBusy] = (0, import_react36.useState)(!1);
    (0, import_react36.useEffect)(() => {
      open2 && (setYm(month), setKind(month === today.slice(0, 7) ? "day" : "month"), setDay(today));
    }, [open2]);
    let period = kind === "day" ? day : ym, valid = kind === "month" || /^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today, rows = valid ? periodRows(data2, kind, period) : [], sum = totals(rows), [y2, m2] = ym.split("-").map(Number), shift = (n) => setYm(isoDate(new Date(y2, m2 - 1 + n, 1)).slice(0, 7)), download = async () => {
      setBusy(!0);
      try {
        await new Promise((r2) => window.setTimeout(r2, 60));
        let blob = buildReport(data2, { kind, period, user, detail }).output("blob"), r = await saveFile(reportFileName(kind, period), blob, "application/pdf");
        r === "saved" ? (fx("success"), toast("Reporte PDF generado", { icon: "download" }), onClose()) : r === "unavailable" && (fx("error"), toast("Esta vista no permite descargar archivos", { icon: "alert" }));
      } catch (e) {
        console.error(e), fx("error"), toast("No se pudo crear el PDF. Intenta de nuevo.", { icon: "alert" });
      }
      setBusy(!1);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      Sheet,
      {
        open: open2,
        onClose,
        title: "Reporte en PDF",
        footer: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { className: "w-full", icon: "download", loading: busy, disabled: !rows.length, onClick: download, children: "Descargar PDF" }),
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "space-y-4 pb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Segmented, { label: "Tipo de reporte", value: kind, onChange: setKind, options: [{ value: "day", label: "Diario" }, { value: "month", label: "Mensual" }] }),
          kind === "day" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "mb-2.5 flex gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chip, { on: day === today, onClick: () => setDay(today), children: "Hoy" }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chip, { on: day === addDays(today, -1), onClick: () => setDay(addDays(today, -1)), children: "Ayer" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("input", { type: "date", "aria-label": "D\xEDa del reporte", "aria-invalid": !valid, className: "field", value: day, max: today, onChange: (e) => setDay(e.target.value) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-center justify-between rounded-full border border-ink/12 bg-white p-1 shadow-e1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconButton, { icon: "left", label: "Mes anterior del reporte", className: "!shadow-none", onClick: () => shift(-1) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "font-display text-[17px] font-semibold", "aria-live": "polite", children: monthName(ym) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconButton, { icon: "right", label: "Mes siguiente del reporte", className: "!shadow-none", disabled: ym >= today.slice(0, 7), onClick: () => shift(1) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "rounded-[22px] border border-ink/10 bg-white p-4 shadow-e1", "aria-live": "polite", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-[14px] font-semibold", children: valid ? kind === "day" ? longDay(day) : monthName(ym) : "Elige un d\xEDa que ya haya pasado" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "num mt-0.5 text-[13px] text-ink-2", children: rows.length ? `${rows.length} ${rows.length === 1 ? "movimiento" : "movimientos"}. Entraron ${cop(sum.inc)} y salieron ${cop(sum.out)}.` : "No hay movimientos en este periodo, as\xED que no hay nada que reportar." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-[14px] font-semibold", children: "Detalle de movimientos" }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "text-[12.5px] text-ink-3", children: "La lista completa al final del reporte" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Switch, { on: detail, onChange: setDetail, label: "Incluir el detalle de movimientos" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-[12.5px] leading-relaxed text-ink-3", children: [
            "Sale en tama\xF1o Carta. Para imprimirlo, abre el archivo descargado y elige Imprimir.",
            data2.prefs.hideAmounts ? " El PDF muestra las cifras aunque en la app est\xE9n ocultas." : ""
          ] })
        ] })
      }
    );
  }

