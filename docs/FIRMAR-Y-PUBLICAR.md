# Firmar y publicar

Antes de cada versión actualiza `version.properties` (lo usan Android y los scripts de iOS).

## Android
1. Crear la llave (una sola vez; guárdala con copia: sin ella no podrás actualizar):

       keytool -genkeypair -v -keystore release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias negocios

2. Secretos en *Settings → Secrets and variables → Actions*: `ANDROID_KEYSTORE_BASE64` (`base64 -w0 release.jks`),
   `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
3. El flujo genera APK y AAB firmados. Para Google Play: cuenta de desarrollador, subir el `.aab`,
   ficha, política de privacidad, seguridad de datos y las pruebas que exija la consola.

Un APK de depuración y uno de release tienen firmas distintas: hay que desinstalar para cambiar
(haz antes la copia de seguridad).

## iOS
1. Cuenta del Apple Developer Program; registrar el ID `co.jesusrangel.negocios`.
2. Crear certificado *Apple Distribution* (exportar `.p12`) y perfil de aprovisionamiento (Ad Hoc o App Store).
3. Secretos: `IOS_CERT_P12_BASE64`, `IOS_CERT_PASSWORD`, `IOS_PROFILE_BASE64`, `IOS_PROFILE_NAME`, `IOS_TEAM_ID`.
4. Variable `IOS_EXPORT_METHOD`: `release-testing` (Ad Hoc, por defecto) o `app-store-connect`.
5. Para App Store: crear la app en App Store Connect, subir el IPA con *Transporter*, probar en TestFlight y enviar a revisión.
   Apple puede rechazar apps que sean solo un sitio web empaquetado; destaca el uso sin conexión y las funciones nativas.
