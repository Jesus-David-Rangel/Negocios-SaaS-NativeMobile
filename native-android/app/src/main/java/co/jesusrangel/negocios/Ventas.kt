package co.jesusrangel.negocios

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

@Composable
fun Ventas(store: Store, user: String) {
    val products = remember(store.version) { store.products }
    val sales = remember(store.version) { store.sales.asReversed() }
    var tab by remember { mutableStateOf("vender") }
    var query by remember { mutableStateOf("") }
    var cart by remember { mutableStateOf(mapOf<String, Int>()) }
    var paying by remember { mutableStateOf(false) }
    var adding by remember { mutableStateOf(false) }
    var receipt by remember { mutableStateOf<Sale?>(null) }
    val context = LocalContext.current
    val subtotal = products.sumOf { it.price * (cart[it.id] ?: 0) }

    Column(Modifier.fillMaxSize().padding(horizontal = 20.dp), Arrangement.spacedBy(8.dp)) {
        Title("Ventas")
        Chips(listOf("vender", "historial"), tab) { tab = it }
        if (tab == "vender") Field("Buscar producto", query, { query = it })
        LazyColumn(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            if (tab == "vender") items(products.filter { it.name.contains(query, true) }, key = { it.id }) { p ->
                val q = cart[p.id] ?: 0
                Item(p.name, (p.stock?.let { "$it disponibles" } ?: "Tocar para agregar") + if (q > 0) " · $q en el carrito" else "", cop(p.price)) {
                    if (p.stock == null || q < p.stock) cart = cart + (p.id to q + 1)
                }
            } else items(sales, key = { it.id }) { s -> Item("Venta #${s.n}", "${s.date} · ${s.method}", cop(s.total)) { receipt = s } }
        }
        if (tab == "vender") {
            if (subtotal > 0) Primary("Cobrar ${cop(subtotal)}") { paying = true }
            OutlinedButton({ adding = true }, Modifier.fillMaxWidth()) { Text("Agregar producto") }
        }
    }

    if (paying) Sheet("Cobrar", { paying = false }) {
        var method by remember { mutableStateOf("efectivo") }
        var discount by remember { mutableLongStateOf(0) }
        var received by remember { mutableLongStateOf(0) }
        var client by remember { mutableStateOf("") }
        val clients = remember(store.version) { store.clients }
        val total = maxOf(0, subtotal - discount)
        val cash = if (method == "efectivo") received else 0
        Column(Modifier.verticalScroll(rememberScrollState()), Arrangement.spacedBy(10.dp)) {
            products.filter { it.id in cart }.forEach { Row { Text("${cart[it.id]} × ${it.name}", Modifier.weight(1f)); Text(cop(it.price * cart.getValue(it.id))) } }
            TextButton({ cart = emptyMap(); paying = false }) { Text("Vaciar carrito") }
            Money("Descuento (opcional)", discount) { discount = it }
            Title("Total ${cop(total)}")
            Chips(listOf("efectivo", "transferencia", "tarjeta", "fiado"), method) { method = it }
            if (method == "efectivo") Money("Monto recibido", received) { received = it }
            if (cash > 0) Text(if (cash < total) "Falta ${cop(total - cash)}" else "Vuelto ${cop(cash - total)}")
            if (method == "fiado") {
                var name by remember { mutableStateOf("") }
                Chips(clients.map { it.name }, clients.find { it.id == client }?.name ?: "") { n -> client = clients.first { it.name == n }.id }
                Field("Cliente nuevo", name, { name = it })
                if (name.isNotBlank()) TextButton({ store.addClient(name.trim()); name = "" }) { Text("Crear cliente") }
            }
            val valid = cart.isNotEmpty() && (cash == 0L || cash >= total) && (method != "fiado" || client.isNotEmpty())
            var sent by remember { mutableStateOf(false) }
            Primary("Confirmar venta", valid && !sent) {
                sent = true
                store.sell(user, cart, total, subtotal - total, cash, method, client)
                cart = emptyMap(); paying = false; receipt = store.sales.last()
            }
        }
    }
    receipt?.let { s -> Sheet("Comprobante", { receipt = null }) {
        val lines = ticket(store.name, s, store.clients.find { it.id == s.client }?.name)
        Column(Modifier.weight(1f, false).verticalScroll(rememberScrollState())) {
            lines.forEach { (l, r) -> Row { Text(l, Modifier.weight(1f)); Text(r) } }
        }
        Primary("Compartir PDF") { sharePdf(context, "comprobante-${s.n}.pdf", lines) }
    } }
    if (adding) Sheet("Producto nuevo", { adding = false }) {
        var name by remember { mutableStateOf("") }
        var price by remember { mutableLongStateOf(0) }
        var stock by remember { mutableStateOf("") }
        Field("Nombre", name, { name = it })
        Money("Precio", price) { price = it }
        Field("Existencias (vacío si no las cuentas)", stock, { stock = it.filter(Char::isDigit).take(6) }, true)
        Primary("Guardar producto", name.isNotBlank() && price > 0) { store.saveProduct(name.trim(), price, stock.toIntOrNull()); adding = false }
    }
}
