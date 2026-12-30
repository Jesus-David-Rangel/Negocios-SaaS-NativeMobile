# Arquitectura

Una sola base web (React) empaquetada localmente en dos contenedores nativos propios.

- `web/src/js/` se concatena en orden numérico; son fragmentos de un mismo ámbito, no módulos independientes.
  Es JavaScript ya transpilado (el TSX original no forma parte del proyecto). La lógica de ventas y fiados está en `*-negocios_tsx.js`.
- `web/src/styles/` contiene fuentes, utilidades y estilos propios. Token de bordes: `--border-color`.
- Puente `window.NegociosNative`: `ready()` retira el splash; `file(nombre, mime, base64, modo)` guarda o comparte.
- Datos: `localStorage` (clave `mostrador:v1`) dentro de la app. No cambiar la clave ni el origen Android `https://negocios.local`.
- Sin permiso de Internet en Android; iOS bloquea toda navegación externa.
- Desinstalar borra los datos: usar la copia de seguridad de la app.
