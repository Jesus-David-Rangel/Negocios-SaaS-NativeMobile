  // src/lib/cloud.ts
  var import_react26 = __toESM(require_react());
  var status = "connecting", listeners2 = /* @__PURE__ */ new Set(), setStatus = (s2) => {
    status = s2, listeners2.forEach((l2) => l2());
  }, useCloud = () => (0, import_react26.useSyncExternalStore)((l2) => (listeners2.add(l2), () => {
    listeners2.delete(l2);
  }), () => status), metaRef = null, daysRef = null, remoteMeta = "", remoteDays = /* @__PURE__ */ new Map(), ready = !1, timer, flushing = !1, again = !1, split = (d2) => {
    let { tx, ...meta } = d2, days = /* @__PURE__ */ new Map();
    for (let t2 of tx) (days.get(t2.date) ?? days.set(t2.date, []).get(t2.date)).push(t2);
    return { meta, days };
  };
  async function readRemote() {
    let m2 = await metaRef.get(), q2 = await daysRef.get();
    remoteDays.clear();
    let tx = [];
    for (let doc of q2.docs) {
      let items = doc.data()?.items ?? [];
      remoteDays.set(doc.id, JSON.stringify(items)), tx.push(...items);
    }
    return m2.exists ? (remoteMeta = JSON.stringify(m2.data()), parseData({ ...JSON.parse(remoteMeta), tx })) : (remoteMeta = "", null);
  }
  async function flush() {
    if (ready) {
      if (flushing) {
        again = !0;
        return;
      }
      flushing = !0;
      try {
        let d2 = getData(), parts = d2 ? split(d2) : null, metaJson = parts ? JSON.stringify(parts.meta) : "", changed = parts ? [...parts.days].filter(([k2, v2]) => remoteDays.get(k2) !== JSON.stringify(v2)) : [], gone = [...remoteDays.keys()].filter((k2) => !parts?.days.has(k2));
        if (changed.length || gone.length || metaJson !== remoteMeta) {
          setStatus("saving");
          for (let [k2, v2] of changed)
            await daysRef.doc(k2).set({ items: JSON.parse(JSON.stringify(v2)) }), remoteDays.set(k2, JSON.stringify(v2));
          for (let k2 of gone)
            await daysRef.doc(k2).delete(), remoteDays.delete(k2);
          metaJson !== remoteMeta && (parts ? await metaRef.set(JSON.parse(metaJson)) : await metaRef.delete(), remoteMeta = metaJson);
        }
        setStatus("synced");
      } catch {
        setStatus("error");
      }
      flushing = !1, again && (again = !1, schedule());
    }
  }
  var schedule = () => {
    window.clearTimeout(timer), timer = window.setTimeout(flush, 500);
  };
  async function connect() {
    try {
      let claude = window.claude;
      if (!claude?.use) return setStatus("local");
      let [db, user] = await Promise.all([claude.use("db"), claude.use("user")]), id3 = db && user ? await user.id() : null;
      if (!db || !id3) return setStatus("local");
      metaRef = db.doc(`data/users/${id3}/meta`), daysRef = metaRef.collection("days");
      let remote = await readRemote(), local = getData();
      if (remote && local && remote.storeId !== local.storeId && local.tx.some((t2) => !t2.demo)) return setStatus("conflict");
      remote && local && remote.storeId !== local.storeId ? replaceData(remote) : remote && (!local || remote.updatedAt > local.updatedAt) && replaceData(remote), ready = !0, subscribe(schedule), await flush(), metaRef.onSnapshot(async (snap) => {
        if (!snap.exists || snap.metadata.fromCache || snap.metadata.hasPendingWrites || flushing) return;
        if ((Number(snap.data()?.updatedAt) || 0) > (getData()?.updatedAt ?? 0)) {
          let fresh = await readRemote();
          fresh && replaceData(fresh);
        }
      }, () => setStatus("error"));
    } catch {
      setStatus("error");
    }
  }

