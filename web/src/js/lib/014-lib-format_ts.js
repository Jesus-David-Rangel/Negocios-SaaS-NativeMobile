  // src/lib/format.ts
  var num = (n) => Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."), cop = (n) => `${n < 0 ? "\u2212" : ""}$ ${num(n)}`, signed = (n, type) => `${type === "in" ? "+" : "\u2212"}$ ${num(n)}`, short = (n) => {
    let a2 = Math.abs(n), s2 = n < 0 ? "\u2212" : "";
    return a2 >= 1e6 ? `${s2}$${(a2 / 1e6).toFixed(a2 >= 1e7 ? 0 : 1).replace(".", ",").replace(",0", "")} M` : a2 >= 1e3 ? `${s2}$${Math.round(a2 / 1e3)} mil` : `${s2}$${Math.round(a2)}`;
  }, onlyDigits = (s2) => s2.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9), pad = (n) => String(n).padStart(2, "0"), isoDate = (d2 = /* @__PURE__ */ new Date()) => `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}`, hhmm = (d2 = /* @__PURE__ */ new Date()) => `${pad(d2.getHours())}:${pad(d2.getMinutes())}`, parseISO = (s2) => {
    let [y2, m2, d2] = s2.split("-").map(Number);
    return new Date(y2, m2 - 1, d2);
  }, addDays = (s2, n) => {
    let d2 = parseISO(s2);
    return d2.setDate(d2.getDate() + n), isoDate(d2);
  }, MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], WEEKDAYS = ["domingo", "lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado"], cap = (s2) => s2.charAt(0).toUpperCase() + s2.slice(1), dayLabel = (iso) => {
    let today = isoDate();
    if (iso === today) return "Hoy";
    if (iso === addDays(today, -1)) return "Ayer";
    let d2 = parseISO(iso), year = d2.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear() ? ` de ${d2.getFullYear()}` : "";
    return `${cap(WEEKDAYS[d2.getDay()])} ${d2.getDate()} de ${MONTHS[d2.getMonth()]}${year}`;
  }, time12 = (t2) => {
    let [h2, m2] = t2.split(":").map(Number);
    return `${h2 % 12 || 12}:${pad(m2)} ${h2 < 12 ? "a. m." : "p. m."}`;
  }, uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8), norm = (s2) => s2.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

