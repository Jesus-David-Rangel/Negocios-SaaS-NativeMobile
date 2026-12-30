  function Finance({ user, onOpenTx, onRegister }) {
    let [v, set] = US("movs");
    return nzh("div", { className: "npad" }, nzh("div", { className: "safe-t px-5" }, nzh(Segmented, { label: "Sección", value: v, onChange: set, options: [{ value: "movs", label: "Movimientos" }, { value: "rep", label: "Balances e informes" }] })),
      v === "movs" ? nzh(Movements, { user, onOpenTx, onRegister }) : nzh(Reports, { user }),
      nzh("div", { className: "nbar" }, nzh(Button, { className: "w-full", icon: "plus", onClick: () => onRegister({ type: "in" }) }, "Ingreso o egreso")));
  }
  var go = (tab) => window.dispatchEvent(new CustomEvent("negocios:go", { detail: tab }));
  function DueCard() {
    let d = useData(), due = nzL(d, "clients").reduce((a, c) => a + balance(d, c.id), 0);
    return nzh("div", { className: "mt-3" }, Row("due", "Por cobrar en fiados", "Aún no es dinero en caja", cop(due), () => go("fiados")));
  }
  return { nzSales: Sales, nzCredits: Credits, nzFinance: Finance, nzDue: DueCard, nzh, NZR };
  })();

