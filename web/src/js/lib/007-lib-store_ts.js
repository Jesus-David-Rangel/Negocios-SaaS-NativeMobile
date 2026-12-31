  // src/lib/store.ts
  var KEY = "mostrador:v1", storageOk = !0;
  function parseData(raw) {
    if (!raw || raw.v !== 1 || !Array.isArray(raw.users) || !raw.users.length) return null;
    let str = (v2, max = 120) => typeof v2 == "string" ? v2.slice(0, max) : "", methods = new Set(METHODS.map((m2) => m2.id)), users = raw.users.filter((u2) => u2 && u2.id && u2.pin && u2.salt).map((u2) => ({
      id: str(u2.id),
      name: str(u2.name, 30) || "Usuario",
      role: u2.role === "cashier" ? "cashier" : "owner",
      pin: str(u2.pin, 200),
      salt: str(u2.salt),
      avatar: str(u2.avatar, 30),
      tutorialDone: !!u2.tutorialDone
    }));
    if (!users.some((u2) => u2.role === "owner")) return null;
    let categories = (Array.isArray(raw.categories) ? raw.categories : []).filter((c2) => c2 && c2.id && c2.name).map((c2) => ({ id: str(c2.id), type: c2.type === "out" ? "out" : "in", name: str(c2.name, 24), icon: str(c2.icon, 30), archived: !!c2.archived })), tx = (Array.isArray(raw.tx) ? raw.tx : []).filter((t2) => t2 && t2.id && Number.isFinite(t2.amount) && t2.amount > 0 && /^\d{4}-\d{2}-\d{2}$/.test(t2.date)).map((t2) => ({
      id: str(t2.id),
      type: t2.type === "out" ? "out" : "in",
      amount: Math.round(t2.amount),
      cat: str(t2.cat),
      method: methods.has(t2.method) ? t2.method : "efectivo",
      date: t2.date,
      time: /^\d{2}:\d{2}$/.test(t2.time) ? t2.time : "12:00",
      note: str(t2.note, 80),
      userId: str(t2.userId),
      createdAt: Number(t2.createdAt) || 0,
      ...t2.demo ? { demo: !0 } : {},
      ...t2.saleId ? { saleId: str(t2.saleId) } : {},
      ...t2.clientId ? { clientId: str(t2.clientId) } : {}
    }));
    return {
      v: 1,
      storeId: str(raw.storeId) || "tienda",
      updatedAt: Number(raw.updatedAt) || 0,
      storeName: str(raw.storeName, 40) || "Mi tienda",
      dailyGoal: Math.max(0, Number(raw.dailyGoal) || 0),
      users,
      categories: categories.length ? categories : CATEGORIES,
      prefs: { ...PREFS, ...raw.prefs || {} },
      biz: { nit: String(raw.biz?.nit || "").slice(0, 30), address: String(raw.biz?.address || "").slice(0, 80), phone: String(raw.biz?.phone || "").slice(0, 30) },
      products: Array.isArray(raw.products) ? raw.products.filter((p) => p && p.id && p.name) : [],
      clients: Array.isArray(raw.clients) ? raw.clients.filter((c) => c && c.id && c.name) : [],
      sales: Array.isArray(raw.sales) ? raw.sales.filter((x) => x && x.id && Array.isArray(x.items)) : [],
      tx
    };
  }
  function load() {
    try {
      let s2 = localStorage.getItem(KEY);
      return s2 ? parseData(JSON.parse(s2)) : null;
    } catch {
      return storageOk = !1, null;
    }
  }
  var data = load(), listeners = /* @__PURE__ */ new Set(), getData = () => data, subscribe = (l2) => (listeners.add(l2), () => {
    listeners.delete(l2);
  });
  var dirty = !1;
  // Guarda después de pintar; misma clave y formato. Si la app pasa a segundo plano, guarda ya.
  function persist() {
    if (!dirty) return;
    dirty = !1;
    let next = data;
    try {
      next ? localStorage.setItem(KEY, JSON.stringify(next)) : localStorage.removeItem(KEY), storageOk = !0;
    } catch {
      storageOk = !1;
    }
  }
  window.addEventListener("pagehide", persist), document.addEventListener("visibilitychange", persist);
  function replaceData(next) {
    data = next, dirty = !0;
    // Borrar la tienda se guarda al instante.
    next ? (requestAnimationFrame(() => setTimeout(persist)), setTimeout(persist, 100)) : persist();
    listeners.forEach((l2) => l2());
  }
  function update(fn) {
    data && replaceData({ ...data, ...fn(data), updatedAt: Date.now() });
  }
  var useData = () => (0, import_react25.useSyncExternalStore)(subscribe, getData), actions = {
    addTx: (t2) => update((d2) => ({ tx: [...d2.tx, t2] })),
    editTx: (t2) => update((d2) => ({ tx: d2.tx.map((x3) => x3.id === t2.id ? t2 : x3) })),
    removeTx: (id3) => update((d2) => ({ tx: d2.tx.filter((x3) => x3.id !== id3) })),
    setPrefs: (p2) => update((d2) => ({ prefs: { ...d2.prefs, ...p2 } })),
    saveUser: (u2) => update((d2) => ({ users: d2.users.some((x3) => x3.id === u2.id) ? d2.users.map((x3) => x3.id === u2.id ? u2 : x3) : [...d2.users, u2] })),
    removeUser: (id3) => update((d2) => ({ users: d2.users.filter((u2) => u2.id !== id3) })),
    saveCategory: (c2) => update((d2) => ({ categories: d2.categories.some((x3) => x3.id === c2.id) ? d2.categories.map((x3) => x3.id === c2.id ? c2 : x3) : [...d2.categories, c2] }))
  }, sorted = (tx) => [...tx].sort((a2, b2) => (a2.date === b2.date ? a2.time === b2.time ? 0 : a2.time < b2.time ? 1 : -1 : a2.date < b2.date ? 1 : -1) || b2.createdAt - a2.createdAt), dayIndex = new WeakMap(), onDate = (tx, date) => {
    // Índice por fecha: se arma una vez por versión de la lista (los cambios crean una lista nueva).
    let m = dayIndex.get(tx);
    if (!m) {
      dayIndex.set(tx, m = new Map());
      for (let t2 of tx) (m.get(t2.date) || m.set(t2.date, []).get(t2.date)).push(t2);
    }
    return m.get(date) || [];
  }, newest = (tx, n) => {
    // Los n más recientes, en el mismo orden que sorted(), sin ordenar todo el historial.
    let cmp = (a2, b2) => (a2.date === b2.date ? a2.time === b2.time ? 0 : a2.time < b2.time ? 1 : -1 : a2.date < b2.date ? 1 : -1) || b2.createdAt - a2.createdAt, top = [];
    for (let t2 of tx) {
      if (top.length === n && cmp(t2, top[n - 1]) >= 0) continue;
      let i = top.length;
      for (; i && cmp(t2, top[i - 1]) < 0; ) i--;
      top.splice(i, 0, t2), top.length > n && top.pop();
    }
    return top;
  }, totals = (tx) => {
    let inc = 0, out = 0;
    for (let t2 of tx) t2.type === "in" ? inc += t2.amount : out += t2.amount;
    return { inc, out, net: inc - out };
  };

