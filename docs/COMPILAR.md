# Compilar

Siempre: `npm ci --prefix web` (Node 18+) y `python3 web/build.py` (los dos proyectos leen `web/dist`).

## Android
Requisitos: JDK 17, Android SDK 35, Gradle 8.7 (o abrir `android/` en Android Studio).

    gradle -p android assembleDebug
    # android/app/build/outputs/apk/debug/app-debug.apk

Para añadir el wrapper: `gradle -p android wrapper --gradle-version 8.7`.

## iOS (requiere macOS y Xcode 16)
Abrir `ios/Negocios.xcodeproj`, elegir tu Team en *Signing & Capabilities* y ejecutar.

## GitHub Actions
Cada push compila ambos. Los artefactos quedan en *Actions → ejecución → Artifacts*.
El IPA sin firmar **no se puede instalar**: solo verifica la compilación.
