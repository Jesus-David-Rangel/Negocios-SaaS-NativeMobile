# Firma estable
En *Settings → Secrets and variables → Actions* crea:
`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
Sin ellos, el APK se firma con una clave temporal y para actualizarlo hay que desinstalar (se borran los datos).
Guarda una copia de la llave: sin ella no podrás actualizar la app.
