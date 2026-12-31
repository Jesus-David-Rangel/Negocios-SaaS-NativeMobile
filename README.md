# Negocios
Gestión de ventas, finanzas y fiados para Android. Autor: **Jesús David Rangel**.

| Carpeta | Contenido |
|---|---|
| `web/src` | Interfaz y lógica (JavaScript ya transpilado, unido en el orden del número de cada archivo) |
| `scripts` | Compilación (TypeScript, Bun) y pruebas en Android |
| `android` | Contenedor nativo mínimo (WebView, sin librerías) |

    bun install
    bun run build     # web/dist
    bun run apk       # requiere JDK 17, Android SDK 35 y Gradle 8.7

GitHub Actions publica el APK (artefacto `Negocios-apk`), compara métricas en un emulador
y guarda resultados en la rama `ci-capturas`. Firma: ver `docs/FIRMAR.md`.
