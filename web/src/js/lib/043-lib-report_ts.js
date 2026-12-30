  // src/lib/report.ts
  var INK2 = [16, 29, 24], INK22 = [58, 72, 66], INK3 = [100, 112, 106], LINE = [184, 193, 187], SOFT = [243, 246, 240], WHITE = [255, 255, 255], IN = [61, 111, 13], OUT = [45, 79, 159], BAD2 = [160, 40, 22], W2 = 612, H2 = 792, M2 = 48, CW = W2 - M2 * 2, TOP = 66, BOTTOM = H2 - 56, clean = (s2) => s2.replace(/\u2212/g, "-").replace(/[^\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\n]/g, "").replace(/ {2,}/g, " "), money = (n) => clean(cop(n)), pct = (part, whole) => whole > 0 ? Math.round(part / whole * 100) : 0, plural = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`, periodRows = (data2, kind, period) => data2.tx.filter((t2) => kind === "day" ? t2.date === period : t2.date.startsWith(period)), longDay = (iso) => {
    let d2 = parseISO(iso);
    return `${cap(WEEKDAYS[d2.getDay()])} ${d2.getDate()} de ${MONTHS[d2.getMonth()]} de ${d2.getFullYear()}`;
  }, monthName = (ym) => {
    let [y2, m2] = ym.split("-").map(Number);
    return `${cap(MONTHS[m2 - 1])} de ${y2}`;
  }, reportFileName = (kind, period) => `mostrador-reporte-${kind === "day" ? "diario" : "mensual"}-${period}.pdf`;
  function groupBy(rows, key, label) {
    let map = /* @__PURE__ */ new Map();
    for (let t2 of rows) {
      let k2 = key(t2), g2 = map.get(k2) ?? { name: label(k2), count: 0, value: 0 };
      g2.count++, g2.value += t2.amount, map.set(k2, g2);
    }
    return [...map.values()].sort((a2, b2) => b2.value - a2.value);
  }
  var nzPDF = () => (nzLoadPdf(), E);
  function buildReport(data2, { kind, period, user, detail, now: now2 = /* @__PURE__ */ new Date() }) {
    nzLoadPdf();
    let doc = new E({ unit: "pt", format: "letter", compress: !0 });
    for (let [file, b64, style] of [["p-400.ttf", poppins_regular_default, "normal"], ["p-500.ttf", poppins_medium_default, "medium"], ["p-600.ttf", poppins_semibold_default, "bold"]])
      doc.addFileToVFS(file, b64), doc.addFont(file, "Poppins", style);
    let rows = periodRows(data2, kind, period), inRows = rows.filter((t2) => t2.type === "in"), outRows = rows.filter((t2) => t2.type === "out"), sum = totals(rows), today = isoDate(now2), title = kind === "day" ? "Reporte diario" : "Reporte mensual", when = kind === "day" ? longDay(period) : monthName(period), store = clean(data2.storeName) || "Mi tienda", catName = (t2) => (id3) => clean(data2.categories.find((c2) => c2.id === id3 && c2.type === t2)?.name ?? "Otros"), methodName = (id3) => METHODS.find((x3) => x3.id === id3)?.name ?? "Otro", userName = (id3) => clean(data2.users.find((u2) => u2.id === id3)?.name.split(" ")[0] ?? ""), cats = { in: groupBy(inRows, (t2) => t2.cat, catName("in")), out: groupBy(outRows, (t2) => t2.cat, catName("out")) };
    doc.setProperties({ title: `${title} - ${when} - ${store}`, subject: "Ingresos y egresos", author: store, creator: "Negocios" }), doc.setLanguage("es-CO");
    let y2 = M2, font = (size, style = "normal", color2 = INK2) => {
      doc.setFont("Poppins", style), doc.setFontSize(size), doc.setTextColor(...color2);
    }, text = (s2, x3, at3, align = "left") => doc.text(s2, x3, at3, { align }), rule = (at3, weight = 0.6, color2 = LINE, x1 = M2, x22 = W2 - M2) => {
      doc.setDrawColor(...color2), doc.setLineWidth(weight), doc.line(x1, at3, x22, at3);
    }, fit = (s2, max) => {
      if (doc.getTextWidth(s2) <= max) return s2;
      for (; s2.length > 1 && doc.getTextWidth(`${s2}\u2026`) > max; ) s2 = s2.slice(0, -1);
      return `${s2.trimEnd()}\u2026`;
    }, newPage = () => {
      doc.addPage(), y2 = TOP;
    }, room = (h2) => {
      y2 + h2 > BOTTOM && newPage();
    }, heading = (s2, need, sub) => {
      room(34 + (sub ? 12 : 0) + need), font(12.5, "bold"), text(s2, M2, y2 + 11), sub && (font(8.5, "normal", INK3), text(sub, W2 - M2, y2 + 11, "right")), rule(y2 + 19, 0.9, INK2), y2 += 30;
    }, section = (title2, rowCount, opts, sub) => {
      let whole = (rowCount + 2) * 18.5;
      heading(title2, whole + 30 <= BOTTOM - TOP ? whole : 70, sub), autoTable(doc, {
        startY: y2,
        margin: { left: M2, right: M2, top: TOP, bottom: H2 - BOTTOM },
        theme: "grid",
        showHead: "everyPage",
        showFoot: "lastPage",
        rowPageBreak: "avoid",
        styles: { font: "Poppins", fontStyle: "normal", fontSize: 8.5, textColor: INK2, lineColor: LINE, lineWidth: 0.6, cellPadding: { top: 4.5, bottom: 4.5, left: 7, right: 7 }, overflow: "linebreak", valign: "middle" },
        headStyles: { fillColor: INK2, textColor: WHITE, fontStyle: "medium", lineColor: INK2 },
        footStyles: { fillColor: SOFT, textColor: INK2, fontStyle: "bold" },
        ...opts
      }), y2 = doc.lastAutoTable.finalY + 22;
    }, right = (...cols) => (d2) => {
      cols.includes(d2.column.index) && (d2.cell.styles.halign = "right");
    };
    font(10, "medium", IN), text(fit(store, CW - 190), M2, y2 + 8), font(23, "bold"), text(title, M2, y2 + 36), font(11, "normal", INK22), text(when, M2, y2 + 54), font(8, "normal", INK3), text("Generado", W2 - M2, y2 + 8, "right"), font(9, "medium", INK22), text(`${now2.getDate()} de ${MONTHS[now2.getMonth()]} de ${now2.getFullYear()}, ${time12(hhmm(now2))}`, W2 - M2, y2 + 21, "right"), font(8, "normal", INK3), text("Preparado por", W2 - M2, y2 + 39, "right"), font(9, "medium", INK22), text(fit(clean(user.name), 170), W2 - M2, y2 + 52, "right"), rule(y2 + 68, 1.8, INK2), y2 += 88;
    let story = tellStory();
    font(9.5, "normal", INK2);
    let lines = story.map((s2) => doc.splitTextToSize(s2, CW - 46)), boxH = 40 + lines.reduce((a2, l2) => a2 + l2.length * 14.5 + 4, 0) + 6;
    doc.setDrawColor(...LINE), doc.setLineWidth(0.8), doc.setFillColor(...SOFT), doc.roundedRect(M2, y2, CW, boxH, 8, 8, "FD"), font(12, "bold"), text("En pocas palabras", M2 + 16, y2 + 24);
    let ly = y2 + 44;
    for (let block of lines) {
      doc.setFillColor(...IN), doc.circle(M2 + 19, ly - 3, 2, "F"), font(9.5, "normal", INK2);
      for (let l2 of block)
        text(l2, M2 + 30, ly), ly += 14.5;
      ly += 4;
    }
    y2 += boxH + 16;
    let gap = 10, cw = (CW - gap * 3) / 4, tiles = (items, h2, big) => {
      room(h2), items.forEach(([label, value, note, color2], i3) => {
        let x3 = M2 + i3 * (cw + gap);
        doc.setDrawColor(...LINE), doc.setLineWidth(0.8), doc.roundedRect(x3, y2, cw, h2, 6, 6, "S"), font(8, "medium", INK3), text(label, x3 + 11, y2 + 17);
        let size = big ? 14.5 : 12;
        for (font(size, "bold", color2 ?? INK2); doc.getTextWidth(value) > cw - 20 && size > 8; ) font(size -= 0.5, "bold", color2 ?? INK2);
        text(fit(value, cw - 20), x3 + 11, y2 + (big ? 37 : 34)), font(7.5, "normal", INK3), text(fit(note, cw - 20), x3 + 11, y2 + h2 - 9);
      }), y2 += h2 + gap;
    }, salesRows = inRows.filter((t2) => t2.cat === "ventas"), avgSale = salesRows.length ? salesRows.reduce((a2, t2) => a2 + t2.amount, 0) / salesRows.length : 0, cash = totals(rows.filter((t2) => t2.method === "efectivo")).net;
    tiles([
      ["Ingresos", money(sum.inc), plural(inRows.length, "movimiento", "movimientos"), IN],
      ["Egresos", money(sum.out), plural(outRows.length, "movimiento", "movimientos"), OUT],
      ["Te qued\xF3", money(sum.net), "Ingresos menos egresos", sum.net < 0 ? BAD2 : INK2],
      ["Venta promedio", salesRows.length ? money(avgSale) : "Sin ventas", plural(salesRows.length, "venta anotada", "ventas anotadas")]
    ], 62, !0);
    let dayTotals = /* @__PURE__ */ new Map();
    for (let d2 of [...new Set(rows.map((t2) => t2.date))].sort()) dayTotals.set(d2, totals(rows.filter((t2) => t2.date === d2)));
    let worked = [...dayTotals.entries()].filter(([, v2]) => v2.inc > 0), best = worked.reduce((b2, [d2, v2]) => v2.inc > b2[1] ? [d2, v2.inc] : b2, ["", 0]), met = data2.dailyGoal ? worked.filter(([, v2]) => v2.inc >= data2.dailyGoal).length : 0, top = cats.out[0];
    if (tiles(kind === "month" ? [
      ["Ingreso por d\xEDa", worked.length ? money(sum.inc / worked.length) : money(0), `En ${plural(worked.length, "d\xEDa con ingresos", "d\xEDas con ingresos")}`],
      ["Mejor d\xEDa", best[0] ? `${parseISO(best[0]).getDate()} de ${MONTHS[parseISO(best[0]).getMonth()]}` : "Sin ingresos", best[0] ? money(best[1]) : "A\xFAn no hay datos"],
      ["D\xEDas en la meta", data2.dailyGoal ? `${met} de ${worked.length}` : "Sin meta", data2.dailyGoal ? `Meta: ${money(data2.dailyGoal)}` : "Se define en Tienda"],
      ["Efectivo neto", money(cash), "Entradas menos salidas", cash < 0 ? BAD2 : INK2]
    ] : [
      ["Meta del d\xEDa", data2.dailyGoal ? `${pct(sum.inc, data2.dailyGoal)}%` : "Sin meta", data2.dailyGoal ? `Meta: ${money(data2.dailyGoal)}` : "Se define en Tienda"],
      ["Mayor gasto", top ? top.name : "Sin gastos", top ? money(top.value) : "No hubo egresos"],
      ["Movimientos", num(rows.length), "Anotados ese d\xEDa"],
      ["Efectivo neto", money(cash), "Entradas menos salidas", cash < 0 ? BAD2 : INK2]
    ], 58, !1), y2 += 12, kind === "month") {
      let [yy, mm] = period.split("-").map(Number), n = new Date(yy, mm, 0).getDate(), days = Array.from({ length: n }, (_2, i3) => dayTotals.get(`${period}-${String(i3 + 1).padStart(2, "0")}`));
      columnChart("Ingresos y egresos por d\xEDa", days.map((d2, i3) => ({ label: String(i3 + 1), a: d2?.inc ?? 0, b: d2?.out ?? 0 })));
    } else {
      let hours = rows.map((t2) => Number(t2.time.slice(0, 2))), from = Math.min(7, ...hours), to = Math.max(20, ...hours);
      columnChart("Ingresos y egresos por hora", Array.from({ length: to - from + 1 }, (_2, i3) => {
        let h2 = from + i3, t2 = totals(rows.filter((r) => Number(r.time.slice(0, 2)) === h2));
        return { label: `${h2 % 12 || 12}${h2 < 12 ? "am" : "pm"}`, a: t2.inc, b: t2.out };
      }));
    }
    shareCharts();
    let catTable = (type, label) => {
      let list = cats[type];
      if (!list.length) return;
      let total = type === "in" ? sum.inc : sum.out;
      section(label, list.length, {
        head: [["Categor\xEDa", "Movimientos", "Valor", "Participaci\xF3n"]],
        body: list.map((g2) => [g2.name, num(g2.count), money(g2.value), `${pct(g2.value, total)}%`]),
        foot: [["Total", num(list.reduce((a2, g2) => a2 + g2.count, 0)), money(total), "100%"]],
        columnStyles: { 0: { cellWidth: CW - 270 }, 1: { cellWidth: 80 }, 2: { cellWidth: 110 }, 3: { cellWidth: 80 } },
        didParseCell: right(1, 2, 3)
      });
    };
    catTable("in", "Ingresos por categor\xEDa"), catTable("out", "Egresos por categor\xEDa");
    let methods = METHODS.map((m2) => ({ name: m2.name, ...totals(rows.filter((t2) => t2.method === m2.id)) })).filter((m2) => m2.inc || m2.out);
    if (section("Medios de pago", methods.length, {
      head: [["Medio de pago", "Entr\xF3", "Sali\xF3", "Saldo"]],
      body: methods.map((m2) => [m2.name, money(m2.inc), money(m2.out), money(m2.net)]),
      foot: [["Total", money(sum.inc), money(sum.out), money(sum.net)]],
      columnStyles: { 0: { cellWidth: CW - 330 }, 1: { cellWidth: 110 }, 2: { cellWidth: 110 }, 3: { cellWidth: 110 } },
      didParseCell: right(1, 2, 3)
    }), kind === "month") {
      let month = MONTHS[Number(period.slice(5, 7)) - 1], last2 = new Date(Number(period.slice(0, 4)), Number(period.slice(5, 7)), 0).getDate(), weeks = [[1, 7], [8, 14], [15, 21], [22, 28], [29, last2]].map(([from, to]) => ({
        from,
        to,
        ...totals(rows.filter((t2) => Number(t2.date.slice(8)) >= from && Number(t2.date.slice(8)) <= to))
      })).filter((w2) => w2.from <= w2.to && (w2.inc || w2.out));
      section("Semana por semana", weeks.length, {
        head: [["Semana", "Ingresos", "Egresos", "Te qued\xF3"]],
        body: weeks.map((w2) => [w2.from === w2.to ? `${w2.from} de ${month}` : `Del ${w2.from} al ${w2.to} de ${month}`, money(w2.inc), money(w2.out), money(w2.net)]),
        foot: [["Total del mes", money(sum.inc), money(sum.out), money(sum.net)]],
        columnStyles: { 0: { cellWidth: CW - 330 }, 1: { cellWidth: 110 }, 2: { cellWidth: 110 }, 3: { cellWidth: 110 } },
        didParseCell: right(1, 2, 3)
      });
      let big = [...outRows].sort((a2, b2) => b2.amount - a2.amount).slice(0, 5);
      big.length && section("Los gastos m\xE1s grandes del mes", big.length - 1, {
        head: [["Fecha", "Categor\xEDa y nota", "Medio", "Valor"]],
        body: big.map((t2) => [`${Number(t2.date.slice(8))} de ${month}`, `${catName("out")(t2.cat)}${t2.note ? `: ${clean(t2.note)}` : ""}`, methodName(t2.method), money(t2.amount)]),
        columnStyles: { 0: { cellWidth: 100 }, 2: { cellWidth: 90 }, 3: { cellWidth: 100 } },
        didParseCell: right(3)
      }), section("D\xEDa por d\xEDa", dayTotals.size, {
        head: [["D\xEDa", "Movimientos", "Ingresos", "Egresos", "Te qued\xF3"]],
        body: [...dayTotals.entries()].map(([d2, v2]) => {
          let date = parseISO(d2);
          return [`${cap(WEEKDAYS[date.getDay()])} ${date.getDate()}`, num(rows.filter((t2) => t2.date === d2).length), money(v2.inc), money(v2.out), money(v2.net)];
        }),
        foot: [["Total del mes", num(rows.length), money(sum.inc), money(sum.out), money(sum.net)]],
        columnStyles: { 0: { cellWidth: CW - 380 }, 1: { cellWidth: 80 }, 2: { cellWidth: 100 }, 3: { cellWidth: 100 }, 4: { cellWidth: 100 } },
        didParseCell: right(1, 2, 3, 4)
      });
    }
    if (detail) {
      let list = sorted(rows).reverse(), body = list.map((t2) => [
        kind === "day" ? time12(t2.time) : `${t2.date.slice(8)}/${t2.date.slice(5, 7)}  ${time12(t2.time)}`,
        `${catName(t2.type)(t2.cat)}${t2.note ? `: ${clean(t2.note)}` : ""}`,
        methodName(t2.method),
        userName(t2.userId),
        `${t2.type === "in" ? "+" : "-"} ${money(t2.amount)}`
      ]);
      section("Detalle de movimientos", list.length, {
        head: [[kind === "day" ? "Hora" : "Fecha y hora", "Categor\xEDa y nota", "Medio", "Anot\xF3", "Valor"]],
        body,
        columnStyles: { 0: { cellWidth: kind === "day" ? 66 : 92 }, 2: { cellWidth: 78 }, 3: { cellWidth: 68 }, 4: { cellWidth: 92 } },
        didParseCell: (d2) => {
          right(4)(d2), d2.section === "body" && d2.column.index === 4 && (d2.cell.styles.textColor = list[d2.row.index].type === "in" ? IN : OUT, d2.cell.styles.fontStyle = "medium");
        }
      }, kind === "day" ? "En orden de registro" : "Ordenados por fecha y hora");
    }
    let notes = ['"Te qued\xF3" es la plata que entr\xF3 menos la que sali\xF3. No incluye el valor de la mercanc\xEDa que sigue en la tienda ni lo que te deben.'];
    rows.some((t2) => t2.demo) && notes.push("Este reporte incluye movimientos de ejemplo."), font(8, "normal", INK3);
    let foot = notes.flatMap((n) => doc.splitTextToSize(n, CW));
    y2 -= 8, room(foot.length * 11 + 4), font(8, "normal", INK3), foot.forEach((l2, i3) => text(l2, M2, y2 + 9 + i3 * 11));
    let pages = doc.getNumberOfPages();
    for (let p2 = 1; p2 <= pages; p2++)
      doc.setPage(p2), p2 > 1 && (font(8.5, "medium", INK22), text(fit(store, 250), M2, 36), font(8.5, "normal", INK3), text(`${title}, ${when.charAt(0).toLowerCase()}${when.slice(1)}`, W2 - M2, 36, "right"), rule(45)), rule(H2 - 38), font(8, "normal", INK3), text(fit(`${store}. Generado con Negocios`, CW - 100), M2, H2 - 24), text(`P\xE1gina ${p2} de ${pages}`, W2 - M2, H2 - 24, "right");
    return doc;
    function tellStory() {
      let out = [], span2 = kind === "day" ? period === today ? `Hoy, hasta las ${time12(hhmm(now2))},` : "Ese d\xEDa" : `En ${MONTHS[Number(period.slice(5, 7)) - 1]}${period === today.slice(0, 7) ? `, hasta el d\xEDa ${now2.getDate()},` : ""}`;
      if (out.push(`${span2} entraron ${money(sum.inc)} y salieron ${money(sum.out)}. ${sum.net >= 0 ? `Te quedaron ${money(sum.net)}.` : `Sali\xF3 m\xE1s plata de la que entr\xF3: faltaron ${money(-sum.net)}.`}`), sum.inc > 0 && !sum.out ? out.push("No hay gastos anotados en este periodo.") : sum.inc > 0 && sum.net >= 0 && out.push(`De cada $ 100 que entraron, te quedaron $ ${pct(sum.net, sum.inc)} despu\xE9s de pagar los gastos.`), kind === "month") {
        let [yy, mm] = period.split("-").map(Number), prevYM = isoDate(new Date(yy, mm - 2, 1)).slice(0, 7), cut = period === today.slice(0, 7) ? now2.getDate() : 31, prev = totals(data2.tx.filter((t2) => t2.date.startsWith(prevYM) && Number(t2.date.slice(8)) <= cut));
        if (prev.inc > 0) {
          let delta = pct(sum.inc - prev.inc, prev.inc), vs = `${MONTHS[(mm + 10) % 12]}${cut < 31 ? " en los mismos d\xEDas" : ""}`;
          out.push(delta === 0 ? `Entr\xF3 casi lo mismo que en ${vs}.` : `Entr\xF3 un ${Math.abs(delta)}% ${delta > 0 ? "m\xE1s" : "menos"} que en ${vs}.`);
        }
      } else {
        let before = [];
        for (let i3 = 1; i3 <= 30 && before.length < 7; i3++) {
          let v2 = totals(data2.tx.filter((t2) => t2.date === addDays(period, -i3))).inc;
          v2 > 0 && before.push(v2);
        }
        if (before.length >= 3) {
          let avg = before.reduce((a2, b2) => a2 + b2, 0) / before.length, delta = Math.round((sum.inc - avg) / avg * 100);
          out.push(Math.abs(delta) < 5 ? `Fue un d\xEDa normal: entr\xF3 casi lo mismo que en tus \xFAltimos ${before.length} d\xEDas (${money(avg)} en promedio).` : `Entr\xF3 un ${Math.abs(delta)}% ${delta > 0 ? "m\xE1s" : "menos"} que en un d\xEDa normal (${money(avg)} en promedio en tus \xFAltimos ${before.length} d\xEDas).`);
        }
        data2.dailyGoal > 0 && out.push(sum.inc >= data2.dailyGoal ? `Cumpliste la meta del d\xEDa de ${money(data2.dailyGoal)}.` : `Para la meta del d\xEDa de ${money(data2.dailyGoal)} faltaron ${money(data2.dailyGoal - sum.inc)}.`);
      }
      cats.out[0] && out.push(`El gasto m\xE1s grande fue ${cats.out[0].name}: ${money(cats.out[0].value)}, el ${pct(cats.out[0].value, sum.out)}% de todo lo que sali\xF3.`);
      let pay = groupBy(inRows, (t2) => t2.method, methodName)[0], via = pay && (["Nequi", "Daviplata"].includes(pay.name) ? pay.name : pay.name.toLowerCase());
      return pay && out.push(`La forma de pago por la que m\xE1s plata entr\xF3 fue ${via}: ${money(pay.value)}, el ${pct(pay.value, sum.inc)}% de los ingresos.`), out;
    }
    function columnChart(label, series) {
      room(200);
      let plotH = Math.min(185, BOTTOM - y2 - 80);
      heading(label, plotH + 36);
      let lx = M2;
      for (let [name, color2] of [["Ingresos", IN], ["Egresos", OUT]])
        doc.setFillColor(...color2), doc.roundedRect(lx, y2 - 2, 8, 8, 2, 2, "F"), font(8.5, "normal", INK22), text(name, lx + 12, y2 + 5), lx += doc.getTextWidth(name) + 28;
      y2 += 16;
      let max = niceCeil(Math.max(1, ...series.flatMap((s2) => [s2.a, s2.b]))), left = M2 + 46, width = CW - 46, base = y2 + plotH;
      for (let i3 = 0; i3 <= 4; i3++) {
        let at3 = base - plotH * i3 / 4;
        rule(at3, i3 ? 0.4 : 0.9, i3 ? [220, 226, 221] : INK22, left, W2 - M2), font(7, "normal", INK3), text(clean(short(max * i3 / 4)), left - 7, at3 + 2.5, "right");
      }
      let slot = width / series.length, bar = Math.min(11, (slot - 4) / 2);
      series.forEach((s2, i3) => {
        let center = left + slot * i3 + slot / 2;
        for (let [v2, color2, x3] of [[s2.a, IN, center - bar - 0.75], [s2.b, OUT, center + 0.75]]) {
          if (v2 <= 0) continue;
          let h2 = Math.max(1.5, v2 / max * plotH);
          doc.setFillColor(...color2), doc.rect(x3, base - h2, bar, h2, "F");
        }
        font(series.length > 20 ? 6.3 : 7, "normal", INK3), text(s2.label, center, base + 11, "center");
      }), y2 = base + 30;
    }
    function shareCharts() {
      let top2 = (list) => list.length <= 5 ? list : [...list.slice(0, 4), { name: "Las dem\xE1s", count: 0, value: list.slice(4).reduce((a2, g2) => a2 + g2.value, 0) }], columns = [["De d\xF3nde entra", top2(cats.in), sum.inc, IN], ["En qu\xE9 se va", top2(cats.out), sum.out, OUT]], height = Math.max(1, ...columns.map((c2) => c2[1].length)) * 27 + 6;
      heading("En qu\xE9 se gana y en qu\xE9 se gasta", height + 20);
      let colW = (CW - 28) / 2;
      columns.forEach(([label, list, total, color2], i3) => {
        let x3 = M2 + i3 * (colW + 28);
        font(9.5, "bold", color2), text(label, x3, y2 + 4);
        let at3 = y2 + 20;
        list.length || (font(8.5, "normal", INK3), text("Sin movimientos en este periodo.", x3, at3 + 6));
        for (let g2 of list) {
          let figure = `${money(g2.value)}  (${pct(g2.value, total)}%)`;
          font(8.5, "medium", INK2), text(figure, x3 + colW, at3 + 4, "right");
          let space = colW - doc.getTextWidth(figure) - 10;
          font(8.5, "normal", INK2), text(fit(g2.name, space), x3, at3 + 4), doc.setFillColor(232, 236, 230), doc.roundedRect(x3, at3 + 9, colW, 5, 2.5, 2.5, "F"), doc.setFillColor(...color2), doc.roundedRect(x3, at3 + 9, Math.max(5, g2.value / Math.max(1, total) * colW), 5, 2.5, 2.5, "F"), at3 += 27;
        }
      }), y2 += height + 36;
    }
  }
  function niceCeil(v2) {
    let base = 10 ** Math.floor(Math.log10(v2));
    return ([1, 1.2, 1.6, 2, 2.4, 3.2, 4, 4.8, 6, 8, 10].find((s2) => s2 * base >= v2) ?? 10) * base;
  }

