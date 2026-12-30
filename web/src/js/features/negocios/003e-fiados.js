  function ClientPick({ value, onChange }) {
    let d = useData(), [name, setName] = US("");
    let add = () => { let c = { id: uid(), name: name.trim() }; update((d) => ({ clients: [...nzL(d, "clients"), c] })); onChange(c.id); setName(""); };
    return nzh("div", null, nzh("div", { className: "flex flex-wrap gap-2" }, nzL(d, "clients").map((c) => nzh(Chip, { key: c.id, on: value === c.id, onClick: () => onChange(c.id) }, c.name))),
      nzh("div", { className: "mt-2 flex gap-2" }, nzh("input", { className: "field min-w-0 flex-1", placeholder: "Cliente nuevo", "aria-label": "Nombre del cliente nuevo", value: name, onChange: (e) => setName(e.target.value) }), nzh(Button, { size: "md", variant: "outline", disabled: !name.trim(), onClick: add }, "Crear")));
  }

  function Credits({ user }) {
    let d = useData(), [filter, setFilter] = US("debe"), [q, setQ] = US(""), [id, setId] = US(null), [neu, setNeu] = US(!1), [name, setName] = US(""), [phone, setPhone] = US(""), [amount, setAmount] = US(""), [note, setNote] = US(""), [method, setMethod] = US("efectivo"), busy = NZR.useRef(0), [shownN, setShownN] = US(3);
    let all = nzL(d, "clients").map((c) => ({ ...c, due: balance(d, c.id), paid: !!accounts(d).get(c.id)?.paid })), total = all.reduce((a, c) => a + c.due, 0);
    let list = all.filter((c) => norm(c.name).includes(norm(q)) && (filter === "todos" || (filter === "debe" ? c.due > 0 : c.due <= 0)));
    let c = all.find((x) => x.id === id), val = digits(amount);
    let state = (c) => c.due <= 0 ? "Saldado" : c.paid ? "Abonado" : "Pendiente";
    let lock = () => Date.now() - busy.current < 800 || (busy.current = Date.now(), !1);
    let abono = (v) => { if (!v || v > c.due || lock()) return; actions.addTx({ id: uid(), type: "in", cat: "fiado", clientId: c.id, amount: v, method, date: isoDate(), time: nowT(), note: "Abono de " + c.name, userId: user.id, createdAt: Date.now() }); setAmount(""); setId(null); fx("success"); toast(v === c.due ? "Deuda saldada" : "Abono registrado"); };
    let debt = () => { if (!val || lock()) return; addSale(mkSale(user, { total: val, method: "fiado", clientId: c.id, note: note.trim(), dueAfter: c.due + val })); setAmount(""); setNote(""); fx("success"); toast("Fiado anotado"); };
    let create = () => { update((d) => ({ clients: [...nzL(d, "clients"), { id: uid(), name: name.trim(), phone: phone.trim() }] })); setName(""); setPhone(""); setNeu(!1); toast("Cliente guardado"); };
    let history = c ? [...nzL(d, "sales").filter((s) => s.clientId === c.id).map((s) => ({ ...s, t: (s.voided ? "Fiado anulado" : "Fiado") + " #" + s.n, v: "+ " + cop(s.total), s: s.note || s.items.map((i) => i.qty + " " + i.name).join(", ") })), ...d.tx.filter((t) => t.clientId === c.id).map((t) => ({ ...t, t: "Abono", v: "− " + cop(t.amount), s: methodOf(t.method).name }))].sort((a, b) => b.createdAt - a.createdAt) : [];
    return nzh("div", { className: "px-5 npad" }, Head("Fiados"),
      nzh("div", { className: "ntotal" }, nzh("small", null, "Cuentas por cobrar"), nzh("b", { className: "num" }, cop(total)), nzh("span", null, all.filter((c) => c.due > 0).length + " clientes con saldo")),
      nzh(Segmented, { label: "Estado", value: filter, onChange: setFilter, options: [{ value: "debe", label: "Deben" }, { value: "ok", label: "Saldados" }, { value: "todos", label: "Todos" }] }),
      nzh("input", { className: "field mt-3 w-full", type: "search", placeholder: "Buscar cliente", "aria-label": "Buscar cliente", value: q, onChange: (e) => setQ(e.target.value) }),
      nzh("div", { className: "mt-3" }, list.length ? nzh(More, { items: list, render: (c) => Row(c.id, c.name, state(c), cop(c.due), () => { setId(c.id); setAmount(""); setShownN(3); }) }) : Empty("ledger", "Sin clientes aquí", "Crea un cliente o cambia el filtro.")),
      Btn("Cliente nuevo", () => setNeu(!0), { icon: "plus" }),
      nzh(Sheet, { open: neu, onClose: () => setNeu(!1), title: "Cliente nuevo" }, Inp("Nombre", name, setName), Inp("Teléfono (opcional)", phone, setPhone, { inputMode: "tel" }), Btn("Guardar cliente", create, { disabled: !name.trim() })),
      nzh(Sheet, { open: !!c, onClose: () => setId(null), title: c?.name || "Cliente" }, c && nzh("div", null,
        nzh("div", { className: "ntotal" }, nzh("small", null, state(c)), nzh("b", { className: "num" }, cop(c.due)), c.phone && nzh("span", null, c.phone)),
        nzh(MoneyField, { label: "Valor", value: amount, onChange: setAmount }), val > c.due && c.due > 0 && nzh("p", { className: "text-[13px] text-danger" }, "Un abono no puede superar el saldo."),
        nzh("div", { className: "my-3 flex flex-wrap gap-2" }, nzPAY.map((m) => nzh(Chip, { key: m.id, on: method === m.id, onClick: () => setMethod(m.id) }, m.name))),
        Btn("Registrar abono", () => abono(val), { disabled: !val || val > c.due }),
        c.due > 0 && Btn("Pagar todo: " + cop(c.due), () => abono(c.due), { variant: "outline" }),
        nzh("div", { className: "ndetail" }, Inp("Detalle del fiado (opcional)", note, setNote)), Btn("Fiar este valor", debt, { variant: "outline", disabled: !val }),
        nzh("h3", { className: "mt-5 mb-2 font-display font-semibold" }, "Historial"),
        history.slice(0, shownN).map((x) => nzh("p", { key: x.id, className: "nline" }, nzh("span", null, x.t, nzh("small", null, dayLabel(x.date) + " · " + time12(x.time) + (x.s ? " · " + x.s : ""))), nzh("b", { className: "num" }, x.v))),
        history.length > shownN && Btn("Cargar más", () => setShownN(shownN + 5), { variant: "outline", size: "md" }))));
  }

