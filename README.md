# Negocios

Gestión de tiendas y pequeños negocios (ventas, finanzas y fiados) para Android, iOS y web.
Autor: **Jesús David Rangel**.

| Carpeta | Contenido |
|---|---|
| `web/` | Aplicación web (`src/` → `dist/index.html`) |
| `android/` | Proyecto nativo (Java, WebView, sin dependencias) |
| `ios/` | Proyecto nativo (Swift, WKWebView, sin dependencias) |
| `assets/` | Icono y recursos del splash originales |
| `docs/` | Arquitectura, compilación, firma y publicación |

| `scripts/` | Compilación de web, Android e iOS |
| `.github/workflows/` | CI (Android, iOS) y publicación de versiones |

## Estructura de `web/src`
`js/vendor` (librerías), `js/lib` (datos y utilidades), `js/ui` (componentes), `js/screens`,
`js/features/negocios` (núcleo, comprobantes, productos, ventas, fiados, finanzas), `js/app`,
`lazy` (PDF bajo demanda), `styles`. Los archivos se unen en el orden del número de su nombre.

## Comandos
    scripts/build-web.sh
    scripts/build-android.sh   # APK y AAB
    scripts/build-ios.sh       # macOS

## Publicar una versión
Actualiza `version.properties`, y crea la etiqueta: `git tag v1.0.2 && git push origin v1.0.2`.
