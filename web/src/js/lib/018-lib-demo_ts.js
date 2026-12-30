  // src/lib/demo.ts
  function demoTx(userId) {
    let s2 = 7, rnd = () => (s2 = s2 * 16807 % 2147483647) / 2147483647, pick = (a2) => a2[Math.floor(rnd() * a2.length)], round = (min, max) => Math.round((min + rnd() * (max - min)) / 500) * 500, out = [], today = isoDate(), now2 = hhmm(), add = (date, time2, type, cat, amount, method, note = "") => {
      date === today && time2 > now2 || out.push({ id: uid() + out.length, type, cat, amount, method, date, time: time2, note, userId, createdAt: Date.now() - out.length, demo: !0 });
    }, m2 = () => {
      let r = rnd();
      return r < 0.62 ? "efectivo" : r < 0.93 ? "transferencia" : "tarjeta";
    }, hours = ["07:15", "08:40", "10:05", "11:30", "12:50", "15:10", "17:25", "18:45", "20:05"];
    for (let i3 = 44; i3 >= 0; i3--) {
      let d2 = addDays(today, -i3), n = 4 + Math.floor(rnd() * 4);
      for (let k2 = 0; k2 < n; k2++) add(d2, pick(hours), "in", "ventas", round(8e3, 68e3), m2(), pick(["", "", "Pan y leche", "Gaseosas", "Mercado de la vecina", "Huevos y arroz"]));
      rnd() < 0.5 && add(d2, pick(hours), "in", "recargas", pick([5e3, 1e4, 2e4]), m2()), rnd() < 0.3 && add(d2, pick(hours), "in", "domicilios", round(12e3, 45e3), "transferencia", "Domicilio del conjunto"), rnd() < 0.18 && add(d2, pick(hours), "in", "fiado", round(1e4, 4e4), "efectivo", "Abono don Carlos"), i3 % 3 === 1 && add(d2, "06:50", "out", "surtido", round(12e4, 26e4), pick(["efectivo", "transferencia"]), "Central de abastos"), i3 % 7 === 2 && add(d2, "09:20", "out", "proveedores", round(6e4, 14e4), "efectivo", "L\xE1cteos"), i3 % 30 === 26 && add(d2, "10:00", "out", "arriendo", 65e4, "transferencia", "Arriendo del local"), i3 % 30 === 20 && add(d2, "14:00", "out", "servicios", round(13e4, 19e4), "transferencia", "Luz y agua"), i3 % 7 === 0 && add(d2, "19:30", "out", "nomina", 9e4, "efectivo", "Turno de la semana"), rnd() < 0.2 && add(d2, pick(hours), "out", "transporte", round(5e3, 18e3), "efectivo");
    }
    return out;
  }

