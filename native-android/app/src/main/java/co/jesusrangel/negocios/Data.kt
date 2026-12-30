package co.jesusrangel.negocios

import android.content.Context
import android.util.AtomicFile
import androidx.compose.runtime.*
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.text.NumberFormat
import java.util.*
import java.util.concurrent.Executors
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.PBEKeySpec

data class Product(val id: String, val name: String, val price: Long, val stock: Int?)
data class Client(val id: String, val name: String)
data class Sale(val id: String, val n: Int, val date: String, val time: String, val total: Long, val discount: Long, val received: Long,
    val method: String, val client: String, val items: List<Triple<String, Int, Long>>)
data class Tx(val id: String, val income: Boolean, val amount: Long, val date: String, val note: String, val cat: String, val client: String)

fun cop(v: Long): String = "$ " + NumberFormat.getIntegerInstance(Locale("es", "CO")).format(v)
fun today(): String = java.time.LocalDate.now().toString()
fun JSONObject.list(key: String): JSONArray = optJSONArray(key) ?: JSONArray().also { put(key, it) }
fun JSONArray.objects() = (0 until length()).map { getJSONObject(it) }
private fun uid() = UUID.randomUUID().toString()

fun hashPin(pin: String, salt: String): String = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
    .generateSecret(PBEKeySpec(pin.toCharArray(), salt.toByteArray(), 60000, 256)).encoded.joinToString("") { "%02x".format(it) }

/** Mismo JSON que las copias de la versión web: los campos desconocidos se conservan. */
class Store(context: Context) {
    private val file = AtomicFile(File(context.filesDir, "data.json"))
    private val io = Executors.newSingleThreadExecutor()
    private var db = runCatching { JSONObject(String(file.readFully())) }.getOrDefault(JSONObject())
    var version by mutableIntStateOf(0); private set

    val name get() = db.optString("storeName", "Mi tienda")
    val ready get() = (db.optJSONArray("users")?.length() ?: 0) > 0

    private fun save() {
        val bytes = db.toString().toByteArray()
        version++
        io.execute {
            val out = file.startWrite()
            try { out.write(bytes); file.finishWrite(out) } catch (e: java.io.IOException) { file.failWrite(out) }
        }
    }
    fun create(store: String, owner: String, pin: String) {
        val salt = uid()
        db = JSONObject().put("v", 1).put("storeId", uid()).put("storeName", store)
        db.list("users").put(JSONObject().put("id", uid()).put("name", owner).put("role", "owner").put("salt", salt)
            .put("pin", hashPin(pin, salt)).put("avatar", "marta").put("tutorialDone", true))
        save()
    }
    fun restore(json: String): Boolean {
        val next = runCatching { JSONObject(json) }.getOrNull() ?: return false
        if (next.optInt("v") != 1 || (next.optJSONArray("users")?.length() ?: 0) == 0) return false
        db = next; save(); return true
    }
    fun export() = db.toString()
    fun login(pin: String): String? = db.list("users").objects().firstOrNull { hashPin(pin, it.optString("salt")) == it.optString("pin") }?.optString("id")

    val products get() = db.list("products").objects().filter { !it.optBoolean("off") }
        .map { Product(it.getString("id"), it.getString("name"), it.optLong("price"), if (it.isNull("stock")) null else it.optInt("stock")) }
    val clients get() = db.list("clients").objects().map { Client(it.getString("id"), it.getString("name")) }
    val sales get() = db.list("sales").objects().filter { !it.optBoolean("voided") }.map { s ->
        Sale(s.getString("id"), s.optInt("n"), s.optString("date"), s.optString("time"), s.optLong("total"), s.optLong("discount"), s.optLong("received"),
            s.optString("method"), s.optString("clientId"), s.list("items").objects().map { Triple(it.optString("name"), it.optInt("qty"), it.optLong("price")) })
    }
    val txs get() = db.list("tx").objects().map {
        Tx(it.getString("id"), it.optString("type") == "in", it.optLong("amount"), it.optString("date"), it.optString("note"), it.optString("cat"), it.optString("clientId"))
    }
    fun balances(): Map<String, Long> {
        val m = HashMap<String, Long>()
        sales.filter { it.client.isNotEmpty() }.forEach { m.merge(it.client, it.total, Long::plus) }
        txs.filter { it.income && it.client.isNotEmpty() }.forEach { m.merge(it.client, -it.amount, Long::plus) }
        return m
    }

    private fun stamp(o: JSONObject, user: String) = o.put("id", uid()).put("date", today())
        .put("time", java.time.LocalTime.now().toString().take(5)).put("userId", user).put("createdAt", System.currentTimeMillis())

    fun addTx(user: String, income: Boolean, amount: Long, method: String, note: String, cat: String, client: String = "") {
        val t = stamp(JSONObject(), user).put("type", if (income) "in" else "out").put("amount", amount).put("method", method).put("note", note).put("cat", cat)
        if (client.isNotEmpty()) t.put("clientId", client)
        db.list("tx").put(t); save()
    }
    fun saveProduct(name: String, price: Long, stock: Int?) {
        db.list("products").put(JSONObject().put("id", uid()).put("name", name).put("price", price).put("stock", stock ?: JSONObject.NULL)); save()
    }
    fun addClient(name: String) { db.list("clients").put(JSONObject().put("id", uid()).put("name", name)); save() }

    /** Venta, inventario y caja cambian en una sola escritura. Un fiado no entra a caja. */
    fun sell(user: String, cart: Map<String, Int>, total: Long, discount: Long, received: Long, method: String, client: String) {
        val items = JSONArray()
        db.list("products").objects().forEach { p ->
            val q = cart[p.getString("id")] ?: return@forEach
            items.put(JSONObject().put("pid", p.getString("id")).put("name", p.getString("name")).put("price", p.optLong("price")).put("qty", q))
            if (!p.isNull("stock")) p.put("stock", maxOf(0, p.optInt("stock") - q))
        }
        addSale(user, items, total, discount, received, method, client)
    }
    fun addSale(user: String, items: JSONArray, total: Long, discount: Long, received: Long, method: String, client: String) {
        val n = db.list("sales").length() + 1
        val sale = stamp(JSONObject(), user).put("n", n).put("items", items).put("total", total).put("discount", discount).put("method", method)
        if (received > 0) sale.put("received", received)
        if (method == "fiado") sale.put("clientId", client).put("dueAfter", (balances()[client] ?: 0) + total)
        db.list("sales").put(sale)
        if (method != "fiado" && total > 0) db.list("tx").put(stamp(JSONObject(), user).put("saleId", sale.getString("id")).put("type", "in")
            .put("cat", "ventas").put("amount", total).put("method", method).put("note", "Venta #$n"))
        save()
    }
}
