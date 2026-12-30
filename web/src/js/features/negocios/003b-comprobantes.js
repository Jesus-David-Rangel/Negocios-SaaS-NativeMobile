  function MoneyField({ label, value, onChange }) {
    let type = (e) => {
      let el = e.target, before = el.value.slice(0, el.selectionStart).replace(/\D/g, "").length;
      onChange(onlyDigits(el.value));
      requestAnimationFrame(() => { let i = 0, n = 0; while (i < el.value.length && n < before) /\d/.test(el.value[i++]) && n++; before || (i = el.value.length); el.setSelectionRange(i, i); });
    };
    return nzh(Field, { label }, nzh("input", { className: "field num", "aria-label": label, inputMode: "numeric", placeholder: "$ 0", value: value ? cop(Number(value)) : "", onChange: type }));
  }
  function ticket(d, s) {
    let biz = d.biz || {}, client = nzL(d, "clients").find((c) => c.id === s.clientId), out = [{ c: d.storeName, big: !0 }];
    [biz.nit && "NIT/CC " + biz.nit, biz.address, biz.phone && "Tel. " + biz.phone].filter(Boolean).forEach((c) => out.push({ c }));
    out.push({ hr: !0 }, { c: s.voided ? "COMPROBANTE ANULADO" : "COMPROBANTE DE VENTA", b: !0 }, { l: "No.", r: String(s.n).padStart(6, "0") }, { l: "Fecha", r: s.date.split("-").reverse().join("/") }, { l: "Hora", r: time12(s.time) });
    client && out.push({ l: "Cliente", r: client.name });
    out.push({ hr: !0 });
    s.items.length ? s.items.forEach((i) => out.push({ l: i.qty + " x " + i.name, r: cop(i.qty * i.price) }, { sub: "c/u " + cop(i.price) })) : out.push({ l: s.note || "Fiado registrado", r: cop(s.total) });
    out.push({ hr: !0 }, { l: "Subtotal", r: cop(s.total + (s.discount || 0)) });
    s.discount && out.push({ l: "Descuento", r: "-" + cop(s.discount) });
    out.push({ l: "TOTAL", r: cop(s.total), big: !0 }, { hr: !0 }, { l: "Medio de pago", r: s.method === "fiado" ? "Fiado (crédito)" : methodOf(s.method).name });
    s.received && out.push({ l: "Recibido", r: cop(s.received) }, { l: "Vuelto", r: cop(s.received - s.total), b: !0 });
    s.method === "fiado" && out.push({ l: "Saldo pendiente", r: cop(s.dueAfter ?? balance(d, s.clientId)), b: !0 });
    out.push({ hr: !0 }, { c: s.voided ? "Venta sin validez" : "¡Gracias por su compra!" });
    return out;
  }
  function ticketPdf(d, s) {
    let clean = (t) => String(t).normalize("NFC").replace(/\u2212/g, "-").replace(/[^\x20-\x7E\xA0-\xFF]/g, " ");
    let PDF = nzPDF(), probe = new PDF({ unit: "mm", format: [80, 200] }), ops = [], y = 8;
    for (let x of ticket(d, s)) {
      if (x.hr) { ops.push({ line: y - 1.5 }); y += 3.5; continue; }
      let size = x.big ? 12 : x.sub ? 7.5 : 8.5, style = x.big || x.b ? "bold" : "normal", step = size * 0.46;
      probe.setFont("courier", style).setFontSize(size);
      if (x.c != null) probe.splitTextToSize(clean(x.c), 70).forEach((t) => { ops.push({ t, x: 40, y, size, style, align: "center" }); y += step; });
      else if (x.sub) { ops.push({ t: clean(x.sub), x: 9, y: y - 0.5, size, style }); y += step; }
      else {
        let r = clean(x.r), left = probe.splitTextToSize(clean(x.l), Math.max(20, 68 - probe.getTextWidth(r)));
        ops.push({ t: r, x: 75, y, size, style, align: "right" });
        left.forEach((t) => { ops.push({ t, x: 5, y, size, style }); y += step; });
      }
    }
    let H = Math.ceil(y + 4), doc = new PDF({ unit: "mm", format: [80, H], orientation: H >= 80 ? "p" : "l", compress: !0 });
    doc.setTextColor(0, 0, 0).setDrawColor(0).setLineWidth(0.15);
    for (let o of ops) o.line != null ? (doc.setLineDashPattern([0.8, 0.8], 0), doc.line(5, o.line, 75, o.line)) : doc.setFont("courier", o.style).setFontSize(o.size).text(o.t, o.x, o.y, { align: o.align || "left" });
    return doc;
  }
  var Ticket = ({ d, s }) => nzh("div", { className: "nticket" }, ticket(d, s).map((x, i) => x.hr ? nzh("hr", { key: i }) : x.c != null ? nzh("p", { key: i, className: "nc" + (x.big ? " nbig" : x.b ? " nb" : "") }, x.c) : x.sub ? nzh("p", { key: i, className: "nsub" }, x.sub) : nzh("p", { key: i, className: "nr" + (x.big ? " nbig" : x.b ? " nb" : "") }, nzh("span", null, x.l), nzh("span", { className: "num" }, x.r))));

  function More({ items, render }) {
    let [n, setN] = US(40), end = NZR.useRef(null), more = n < items.length;
    NZR.useEffect(() => {
      if (!more) return;
      let io = new IntersectionObserver((e) => e[0].isIntersecting && setN((v) => v + 40), { rootMargin: "900px" });
      return io.observe(end.current), () => io.disconnect();
    }, [n, more]);
    return nzh(NZR.Fragment, null, items.slice(0, n).map(render), more && nzh("div", { ref: end, style: { height: 1, gridColumn: "1 / -1" } }));
  }

