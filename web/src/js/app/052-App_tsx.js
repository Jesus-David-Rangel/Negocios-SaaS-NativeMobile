  // src/App.tsx
  var import_jsx_runtime23 = __toESM(require_jsx_runtime()), NAV = [
    { id: "home", label: "Inicio", icon: "house", tour: "nav-home" },
    { id: "sales", label: "Ventas", icon: "store", tour: "nav-sales" },
    { id: "movs", label: "Finanzas", icon: "chart", tour: "nav-movs" },
    { id: "fiados", label: "Fiados", icon: "notebook", tour: "nav-fiados" },
    { id: "store", label: "Más", icon: "layers", tour: "nav-store" }
  ];
  function App({ restored }) {
    let data2 = useData(), [booting, setBooting] = (0, import_react43.useState)(!getData()), [userId, setUserId] = (0, import_react43.useState)(restored.userId ?? null), [tab, setTab] = (0, import_react43.useState)(restored.tab ?? "home"), [draft, setDraft] = (0, import_react43.useState)(null), [detail, setDetail] = (0, import_react43.useState)(null), [tour, setTour] = (0, import_react43.useState)(null), [openStore, setOpenStore] = (0, import_react43.useState)(!1), lastUser = (0, import_react43.useRef)(), root = (0, import_react43.useRef)(null), scroller = (0, import_react43.useRef)(null), user = data2?.users.find((u2) => u2.id === userId);
    (0, import_react43.useEffect)(() => {
      let t2 = window.setTimeout(() => setBooting(!1), 3500);
      return connect().finally(() => {
        window.clearTimeout(t2), setBooting(!1);
      }), () => window.clearTimeout(t2);
    }, []), (0, import_react43.useEffect)(() => {
      window.claude?.hot?.snapshot?.(() => ({ userId: userId ?? void 0, tab }));
    }, [userId, tab]);
    let lock = (0, import_react43.useCallback)(() => {
      setUserId((prev) => (prev && (lastUser.current = prev), null)), setDraft(null), setDetail(null), setTour(null), setTab("home");
    }, []), had = (0, import_react43.useRef)(!!data2);
    (0, import_react43.useEffect)(() => {
      had.current && !data2 && lock(), had.current = !!data2;
    }, [data2, lock]);
    let minutes = data2?.prefs.autoLockMin ?? 0;
    (0, import_react43.useEffect)(() => {
      if (!userId || !minutes) return;
      let last2 = Date.now(), touch2 = () => {
        Date.now() - last2 > minutes * 6e4 ? lock() : last2 = Date.now();
      }, check2 = () => {
        Date.now() - last2 > minutes * 6e4 && lock();
      }, events = ["pointerdown", "keydown", "wheel", "touchstart"];
      events.forEach((e) => window.addEventListener(e, touch2, { capture: !0, passive: !0 })), document.addEventListener("visibilitychange", check2);
      let t2 = window.setInterval(check2, 1e4);
      return () => {
        events.forEach((e) => window.removeEventListener(e, touch2, !0)), document.removeEventListener("visibilitychange", check2), window.clearInterval(t2);
      };
    }, [userId, minutes, lock]), (0, import_react43.useEffect)(() => {
      document.documentElement.style.setProperty("--glass", String((data2?.prefs.glass ?? 55) / 100));
    }, [data2?.prefs.glass]), (0, import_react43.useEffect)(() => {
      scroller.current?.scrollTo({ top: 0 });
    }, [tab]), (0, import_react43.useEffect)(() => {
      if (user && !user.tutorialDone) {
        setTab("home");
        let t2 = window.setTimeout(() => setTour(0), 500);
        return () => window.clearTimeout(t2);
      }
    }, [user?.id]);
    NZR.useEffect(() => { booting && !data2 || requestAnimationFrame(() => window.NegociosNative?.ready()); }, [booting, data2]);
    NZR.useEffect(() => { let f = (e) => setTab(e.detail); return window.addEventListener("negocios:go", f), () => window.removeEventListener("negocios:go", f); }, []);
    let endTour = () => {
      setTour(null), user && !user.tutorialDone && actions.saveUser({ ...user, tutorialDone: !0 });
    }, nextTour = () => tour !== null && tour < STEPS.length - 1 ? setTour(tour + 1) : (endTour(), fx("success")), practicing = (0, import_react43.useRef)(!1), calm2 = !!data2?.prefs.reduceMotion, body;
    return data2 ? user ? body = /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("main", { ref: scroller, className: "scroll absolute inset-0", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Once, { id: "tab:" + tab, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(motion.div, { initial: { opacity: 0, x: 14 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.22, ease: "easeOut" }, children: [
        tab === "home" && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Home, { user, onRegister: (x) => x?.cat === "fiado" ? setTab("fiados") : setDraft(x), onOpenTx: (t2) => setDetail(t2.id), onSeeAll: () => setTab("movs"), onLock: lock, onProfile: () => setTab("store"), onGoal: () => {
          setOpenStore(!0), setTab("store");
        } }),
        tab === "movs" && nzh(nzFinance, { user, onOpenTx: (t) => setDetail(t.id), onRegister: setDraft }),
        tab === "sales" && nzh(nzSales, { user }),
        tab === "fiados" && nzh(nzCredits, { user }),
        tab === "store" && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(StoreScreen, { user, openStore, onStoreOpened: () => setOpenStore(!1), onLock: lock, onTour: () => {
          setTab("home"), window.setTimeout(() => setTour(0), 300);
        } })
      ] }, tab) }, tab) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("nav", { "aria-label": "Principal", className: "safe-b pointer-events-none absolute inset-x-0 bottom-0 z-30 px-4", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "glass pointer-events-auto mx-auto flex h-[68px] items-center rounded-full px-2", children: NAV.map((n, i3) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_react43.default.Fragment, { children: [
        !1 && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", "aria-label": "Anotar movimiento", onClick: () => {
          fx("open"), setDraft({ type: "in" });
        }, className: "press mx-1 grid size-[54px] shrink-0 place-items-center rounded-full border border-ink/30 bg-lime shadow-e2", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon2, { name: "plus", size: 26, stroke: 2.4 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
          "button",
          {
            type: "button",
            "data-tour": n.tour,
            "aria-current": tab === n.id ? "page" : void 0,
            onClick: () => {
              fx("tap"), setTab(n.id);
            },
            className: `relative flex h-[54px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[10.5px] font-semibold transition-colors ${tab === n.id ? "text-white" : "text-ink-2 hover:bg-white/60"}`,
            children: [
              tab === n.id && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(motion.span, { layoutId: "nav-pill", transition: nzSeen.has("tab:" + n.id) ? { duration: 0 } : spring2, className: "absolute inset-0 rounded-full bg-night" }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "relative", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon2, { name: n.icon, size: 20 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "relative", children: n.label })
            ]
          }
        )
      ] }, n.id)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Register, { draft, userId: user.id, onClose: () => {
        setDraft(null), practicing.current = !1;
      }, onPracticeDone: nextTour }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TxDetail, { id: detail, user, onClose: () => setDetail(null), onRegister: setDraft }),
      tour !== null && !draft && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        Tutorial,
        {
          step: tour,
          root,
          onNext: nextTour,
          onPrev: () => setTour(Math.max(0, tour - 1)),
          onSkip: endTour,
          onPractice: () => setDraft({ type: "in", practice: !0 })
        }
      )
    ] }) : body = /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Lock2, { initial: lastUser.current, onUnlock: (id3) => {
      setUserId(id3), setTab("home");
    } }) : body = booting ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Boot, {}) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Onboarding, { onDone: (id3) => {
      setUserId(id3), setTab("home");
    } }), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(MotionConfig, { reducedMotion: calm2 ? "always" : "user", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "stage", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { ref: root, id: "device", className: `device ${calm2 ? "calm" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(motion.div, { className: "absolute inset-0", initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.25 }, children: body }, data2 ? user ? "app" : "lock" : "setup"),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Toaster, {})
    ] }) }) });
  }
  function Boot() {
    return null;
  }

