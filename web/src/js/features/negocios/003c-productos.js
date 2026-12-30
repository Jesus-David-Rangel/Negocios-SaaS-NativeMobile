  function ProductSheet({ item, onClose }) {
    let [f, set] = US({});
    NZR.useEffect(() => { item && set({ name: item.name || "", price: String(item.price || ""), stock: item.stock == null ? "" : String(item.stock) }); }, [item]);
    let ok = f.name?.trim() && digits(f.price || "");
    let save = (extra) => { let p = { id: item.id || uid(), name: f.name.trim(), price: digits(f.price), stock: f.stock === "" ? null : digits(f.stock), ...extra }; update((d) => ({ products: [...nzL(d, "products").filter((x) => x.id !== p.id), p] })); fx("success"); toast(extra ? "Producto retirado" : "Producto guardado"); onClose(); };
    return nzh(Sheet, { open: !!item, onClose, title: item?.id ? "Editar producto" : "Producto nuevo" }, item && nzh("div", { className: "ncompact" },
      Inp("Nombre", f.name || "", (v) => set({ ...f, name: v })),
      nzh(MoneyField, { label: "Precio", value: f.price || "", onChange: (v) => set({ ...f, price: v }) }),
      Inp("Existencias (vacío si no las cuentas)", f.stock || "", (v) => set({ ...f, stock: v }), { inputMode: "numeric" }),
      Btn("Guardar producto", () => save(), { disabled: !ok, size: "md" }),
      item.id && Btn("Retirar del catálogo", () => save({ off: !0 }), { variant: "outline", size: "md" })));
  }

