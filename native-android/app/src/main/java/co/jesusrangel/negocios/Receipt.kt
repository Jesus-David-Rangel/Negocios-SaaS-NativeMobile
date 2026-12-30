package co.jesusrangel.negocios

import android.content.*
import android.database.Cursor
import android.database.MatrixCursor
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import android.net.Uri
import android.os.ParcelFileDescriptor
import android.provider.OpenableColumns
import java.io.File

fun ticket(shop: String, s: Sale, client: String?): List<Pair<String, String>> = buildList {
    add(shop to ""); add("Comprobante de venta" to "%06d".format(s.n)); add("${s.date} ${s.time}" to "")
    client?.let { add("Cliente" to it) }
    add("" to "")
    s.items.forEach { (name, qty, price) -> add("$qty x $name" to cop(qty * price)) }
    add("" to ""); add("Subtotal" to cop(s.total + s.discount))
    if (s.discount > 0) add("Descuento" to "-" + cop(s.discount))
    add("TOTAL" to cop(s.total)); add("Medio de pago" to s.method)
    if (s.received > 0) { add("Recibido" to cop(s.received)); add("Vuelto" to cop(s.received - s.total)) }
    add("" to ""); add("¡Gracias por su compra!" to "")
}

/** Ticket vectorial de 80 mm (227 pt) con altura según el contenido. */
fun sharePdf(context: Context, name: String, lines: List<Pair<String, String>>) {
    val pdf = PdfDocument()
    val page = pdf.startPage(PdfDocument.PageInfo.Builder(227, 28 + lines.size * 13, 1).create())
    val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply { typeface = Typeface.MONOSPACE; textSize = 8.5f }
    lines.forEachIndexed { i, (l, r) ->
        val y = 22f + i * 13
        paint.textAlign = Paint.Align.LEFT
        page.canvas.drawText(l.take(if (r.isEmpty()) 41 else 40 - r.length), 9f, y, paint)
        paint.textAlign = Paint.Align.RIGHT
        page.canvas.drawText(r, 218f, y, paint)
    }
    pdf.finishPage(page)
    val file = File(context.cacheDir, name)
    file.outputStream().use(pdf::writeTo)
    pdf.close()
    val uri = Uri.parse("content://${context.packageName}.files/$name")
    val send = Intent(Intent.ACTION_SEND).setType("application/pdf").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    send.clipData = ClipData.newRawUri(name, uri)
    context.startActivity(Intent.createChooser(send, "Compartir"))
}

class Files : ContentProvider() {
    private fun file(uri: Uri) = File(context!!.cacheDir, File(uri.lastPathSegment!!).name)
    override fun onCreate() = true
    override fun openFile(uri: Uri, mode: String): ParcelFileDescriptor = ParcelFileDescriptor.open(file(uri), ParcelFileDescriptor.MODE_READ_ONLY)
    override fun query(uri: Uri, p: Array<String>?, s: String?, a: Array<String>?, o: String?): Cursor =
        MatrixCursor(arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE)).apply { addRow(arrayOf<Any>(file(uri).name, file(uri).length())) }
    override fun getType(uri: Uri) = "application/pdf"
    override fun insert(uri: Uri, values: ContentValues?): Uri? = null
    override fun delete(uri: Uri, s: String?, a: Array<String>?) = 0
    override fun update(uri: Uri, v: ContentValues?, s: String?, a: Array<String>?) = 0
}
