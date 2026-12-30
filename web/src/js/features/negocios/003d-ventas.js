  function Sales({ user }) {
    let d = useData(), [view, setView] = US("pos"), [q, setQ] = US(""), [cart, setCart] = US({}), [pay, setPay] = US(!1), [method, setMethod] = US("efectivo"), [client, setClient] = US(""), [disc, setDisc] = US(""), [prod, setProd] = US(null), [open, setOpen] = US(null), [ask, setAsk] = US(!1), busy = NZR.useRef(!1), [got, setGot] = US(""), [showDisc, setShowDisc] = US(!1);
    let owner = user.role === "owner", prods = nzL(d, "products").filter((p) => !p.off), shown = prods.filter((p) => norm(p.name).includes(norm(q)));
    let items = prods.filter((p) => cart[p.id]).map((p) => ({ pid: p.id, name: p.name, price: p.price, qty: cart[p.id] }));
    let sub = items.reduce((a, i) => a + i.price * i.qty, 0), discount = Math.min(digits(disc), sub), total = sub - discount, received = method === "efectivo" ? Number(got || 0) : 0, short = received > 0 && received < total;
    let qty = (p, n) => { fx("tap"); setCart((c) => { let v = Math.max(0, (c[p.id] || 0) + n); if (p.stock != null) v = Math.min(v, p.stock); return { ...c, [p.id]: v }; }); };
    let confirm = () => {
      if (busy.current || !items.length || short) return; busy.current = !0;
      let s = mkSale(user, { items, discount, total, method, clientId: method === "fiado" ? client : void 0, ...received ? { received } : {}, ...method === "fiado" ? { dueAfter: balance(getData(), client) + total } : {} });
      addSale(s); fx("success"); toast(method === "fiado" ? "Fiado anotado" : "Venta registrada");
      setCart({}); setDisc(""); setGot(""); setShowDisc(!1); setClient(""); setMethod("efectivo"); setPay(!1); setOpen(s.id); busy.current = !1;
    };
    let sale = nzL(d, "sales").find((s) => s.id === open), who = (id) => nzL(d, "clients").find((c) => c.id === id)?.name;
    let pdf = async (mode) => {
      try {
        let blob = ticketPdf(d, sale).output("blob"), name = "comprobante-" + String(sale.n).padStart(6, "0") + ".pdf", file = new File([blob], name, { type: "application/pdf" });
        if (window.NegociosNative) { let done = await saveFile(name, blob, "application/pdf", mode); return mode === "save" && done === "saved" && toast("PDF guardado"); }
        if (mode === "share" && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], title: name });
        let r = await saveFile(name, blob, "application/pdf");
        r === "saved" ? toast(mode === "share" ? "Este equipo no comparte archivos: se descargó el PDF" : "PDF descargado") : toast("No se pudo guardar el PDF", { icon: "alert" });
      } catch (e) { e.name !== "AbortError" && toast("No se pudo crear o compartir el PDF", { icon: "alert" }); }
    };
    return nzh("div", { className: "px-5 npad" }, Head("Ventas"),
      nzh(Segmented, { label: "Vista", value: view, onChange: setView, options: [{ value: "pos", label: "Vender" }, { value: "hist", label: "Historial" }, { value: "prod", label: "Productos" }] }),
      view !== "hist" && prods.length > 0 && nzh("input", { className: "field mt-3 w-full", type: "search", placeholder: "Buscar producto", "aria-label": "Buscar producto", value: q, onChange: (e) => setQ(e.target.value) }),
      view !== "hist" && !prods.length && Empty("register", "Tu catálogo está vacío", "Agrega un producto para empezar a vender."),
      view === "pos" && nzh("div", { className: "mt-3 grid grid-cols-2 gap-2.5" }, nzh(More, { items: shown, render: (p) => nzh("div", { key: p.id, className: "ncard" + (cart[p.id] ? " on" : "") },
        nzh("button", { type: "button", className: "press w-full text-left", disabled: p.stock === 0, onClick: () => qty(p, 1) }, nzh("b", null, p.name), nzh("span", { className: "num" }, cop(p.price)), nzh("small", null, p.stock === 0 ? "Agotado" : p.stock == null ? "Tocar para agregar" : p.stock + " disponibles")),
        cart[p.id] > 0 && nzh("div", { className: "nqty" }, nzh("button", { type: "button", "aria-label": "Quitar uno", onClick: () => qty(p, -1) }, nzh(Icon2, { name: "minus" })), nzh("b", { className: "num" }, cart[p.id]), nzh("button", { type: "button", "aria-label": "Agregar uno", onClick: () => qty(p, 1) }, nzh(Icon2, { name: "plus" })))) })),
      view === "prod" && nzh("div", { className: "mt-3" }, nzh(More, { items: shown, render: (p) => Row(p.id, p.name, p.stock == null ? "Sin control de existencias" : p.stock + " en existencia", cop(p.price), () => setProd(p)) })),
      view !== "hist" && Btn("Agregar producto", () => setProd({}), { variant: "outline", icon: "plus" }),
      view === "hist" && nzh("div", { className: "mt-3" }, nzL(d, "sales").length ? nzh(More, { items: [...d.sales].reverse(), render: (s) => Row(s.id, "Venta #" + s.n + (s.voided ? " (anulada)" : ""), dayLabel(s.date) + " · " + (s.method === "fiado" ? "Fiado a " + who(s.clientId) : methodOf(s.method).name), cop(s.total), () => setOpen(s.id)) }) : Empty("today", "Aún no hay ventas", "Las ventas que registres aparecen aquí.")),
      view === "pos" && items.length > 0 && nzh("div", { className: "nbar" }, nzh(Button, { className: "w-full", onClick: () => setPay(!0) }, "Cobrar " + cop(sub))),
      nzh(Sheet, { open: pay, onClose: () => setPay(!1), title: "Cobrar" },
        nzh("div", { className: "nitems" }, items.map((i) => nzh("p", { key: i.pid, className: "nline" }, nzh("span", null, i.qty + " × " + i.name), nzh("b", { className: "num" }, cop(i.qty * i.price))))),
        nzh("div", { className: "nsum" }, discount > 0 && nzh("p", null, nzh("span", null, "Descuento"), nzh("span", { className: "num" }, "− " + cop(discount))), nzh("p", { className: "ntot" }, nzh("span", null, "Total por pagar"), nzh("b", { className: "num" }, cop(total)))),
        showDisc ? nzh(MoneyField, { label: "Descuento (opcional)", value: disc, onChange: setDisc }) : nzh("button", { type: "button", className: "nlink", onClick: () => setShowDisc(!0) }, "Agregar descuento"),
        nzh("div", { className: "flex flex-wrap gap-2 mb-3" }, [...nzPAY, { id: "fiado", name: "Fiado", icon: "notebook" }].map((m) => nzh(Chip, { key: m.id, on: method === m.id, icon: m.icon, onClick: () => setMethod(m.id) }, m.name))),
        method === "efectivo" && nzh(MoneyField, { label: "Monto recibido", value: got, onChange: setGot }),
        received > 0 && nzh("div", { className: "nsum", role: "status" }, nzh("p", null, nzh("span", null, "Recibido"), nzh("span", { className: "num" }, cop(received))), nzh("p", { className: "ntot" + (short ? " text-danger" : "") }, nzh("span", null, short ? "Falta" : "Vuelto"), nzh("b", { className: "num" }, cop(Math.abs(received - total))))),
        method === "fiado" && nzh("div", { className: "mt-3" }, nzh(ClientPick, { value: client, onChange: setClient })),
        Btn(method === "fiado" ? "Anotar fiado" : "Confirmar venta", confirm, { disabled: !items.length || short || method === "fiado" && !client })),
      nzh(Sheet, { open: !!sale, onClose: () => setOpen(null), title: "Comprobante" }, sale && nzh("div", null, nzh(Ticket, { d, s: sale }), Btn("Descargar PDF", () => pdf("save"), { icon: "download" }), Btn("Compartir PDF", () => pdf("share"), { variant: "outline" }), owner && !sale.voided && Btn("Anular venta", () => setAsk(!0), { variant: "outline" }))),
      nzh(Dialog, { open: ask, onClose: () => setAsk(!1), title: "¿Anular esta venta?", body: "Se devuelven las existencias y se retira el dinero o la deuda. Queda en el historial.", confirm: "Anular", onConfirm: () => { setAsk(!1); voidSale(sale); } }),
      nzh(ProductSheet, { item: prod, onClose: () => setProd(null) }));
  }

