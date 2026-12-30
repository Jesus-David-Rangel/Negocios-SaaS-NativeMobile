package co.jesusrangel.negocios

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import android.widget.Toast

private val Page = Modifier.fillMaxSize().padding(horizontal = 20.dp)

@Composable
private fun restorer(store: Store): () -> Unit {
    val context = LocalContext.current
    val pick = rememberLauncherForActivityResult(OpenDocument()) { uri ->
        uri ?: return@rememberLauncherForActivityResult
        val ok = runCatching { store.restore(context.contentResolver.openInputStream(uri)!!.use { it.readBytes().decodeToString() }) }.getOrDefault(false)
        Toast.makeText(context, if (ok) "Copia restaurada" else "Archivo no válido", Toast.LENGTH_SHORT).show()
    }
    return { pick.launch(arrayOf("*/*")) }
}

@Composable
fun Access(store: Store, onUser: (String) -> Unit) {
    var shop by remember { mutableStateOf("") }
    var owner by remember { mutableStateOf("") }
    var pin by remember { mutableStateOf("") }
    var error by remember { mutableStateOf(false) }
    val restore = restorer(store)
    val ready = remember(store.version) { store.ready }
    Column(Page, Arrangement.spacedBy(12.dp, Alignment.CenterVertically)) {
        Title(if (ready) store.name else "Crea tu tienda")
        if (!ready) { Field("Nombre de la tienda", shop, { shop = it }); Field("Tu nombre", owner, { owner = it }) }
        Field("PIN de 4 dígitos", pin, { pin = it.filter(Char::isDigit).take(4); error = false }, true)
        if (error) Text("PIN incorrecto", color = MaterialTheme.colorScheme.error)
        Primary(if (ready) "Entrar" else "Crear", pin.length == 4 && (ready || shop.isNotBlank() && owner.isNotBlank())) {
            if (!ready) store.create(shop.trim(), owner.trim(), pin)
            store.login(pin)?.let(onUser) ?: run { error = true; pin = "" }
        }
        if (!ready) TextButton(restore) { Text("Restaurar una copia de seguridad") }
    }
}

@Composable
fun Inicio(store: Store, goFiados: () -> Unit) {
    val txs = remember(store.version) { store.txs.asReversed() }
    val due = remember(store.version) { store.balances().values.sum() }
    val day = txs.filter { it.date == today() }
    val income = day.filter { it.income }.sumOf { it.amount }
    val out = day.filter { !it.income }.sumOf { it.amount }
    LazyColumn(Page, verticalArrangement = Arrangement.spacedBy(8.dp)) {
        item { Title(store.name) }
        item { Item("Te queda hoy", "Entró ${cop(income)} · Salió ${cop(out)}", cop(income - out)) }
        item { Item("Por cobrar en fiados", "Aún no es dinero en caja", cop(due), goFiados) }
        item { Text("Actividad reciente", style = MaterialTheme.typography.titleLarge) }
        items(txs.take(20), key = { it.id }) { Item(it.note.ifBlank { it.cat }, it.date, (if (it.income) "+" else "−") + cop(it.amount)) }
    }
}

@Composable
fun Finanzas(store: Store, user: String) {
    val txs = remember(store.version) { store.txs.asReversed() }
    var filter by remember { mutableStateOf("todos") }
    var adding by remember { mutableStateOf(false) }
    val shown = txs.filter { filter == "todos" || it.income == (filter == "ingresos") }
    Column(Page, Arrangement.spacedBy(8.dp)) {
        Title("Finanzas")
        Chips(listOf("todos", "ingresos", "egresos"), filter) { filter = it }
        Text("Balance ${cop(shown.sumOf { if (it.income) it.amount else -it.amount })}", style = MaterialTheme.typography.titleLarge)
        LazyColumn(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(shown, key = { it.id }) { Item(it.note.ifBlank { it.cat }, "${it.date} · ${it.cat}", (if (it.income) "+" else "−") + cop(it.amount)) }
        }
        Primary("Ingreso o egreso") { adding = true }
    }
    if (adding) Sheet("Movimiento", { adding = false }) {
        var kind by remember { mutableStateOf("ingreso") }
        var amount by remember { mutableLongStateOf(0) }
        var method by remember { mutableStateOf("efectivo") }
        var note by remember { mutableStateOf("") }
        Chips(listOf("ingreso", "egreso"), kind) { kind = it }
        Money("Valor", amount) { amount = it }
        Chips(listOf("efectivo", "transferencia", "tarjeta"), method) { method = it }
        Field("Nota", note, { note = it })
        Primary("Guardar", amount > 0) {
            store.addTx(user, kind == "ingreso", amount, method, note.trim(), if (kind == "ingreso") "otros-in" else "surtido")
            adding = false
        }
    }
}

@Composable
fun Fiados(store: Store, user: String) {
    val clients = remember(store.version) { store.clients }
    val due = remember(store.version) { store.balances() }
    var open by remember { mutableStateOf<Client?>(null) }
    var name by remember { mutableStateOf("") }
    Column(Page, Arrangement.spacedBy(8.dp)) {
        Title("Fiados")
        Item("Cuentas por cobrar", "${due.values.count { it > 0 }} clientes con saldo", cop(due.values.sum()))
        LazyColumn(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(clients, key = { it.id }) { c -> val d = due[c.id] ?: 0; Item(c.name, if (d > 0) "Pendiente" else "Saldado", cop(d)) { open = c } }
        }
        Field("Cliente nuevo", name, { name = it })
        Primary("Guardar cliente", name.isNotBlank()) { store.addClient(name.trim()); name = "" }
    }
    open?.let { c -> Sheet(c.name, { open = null }) {
        val balance = due[c.id] ?: 0
        var amount by remember { mutableLongStateOf(0) }
        var method by remember { mutableStateOf("efectivo") }
        var shown by remember { mutableIntStateOf(3) }
        val history = remember(store.version) {
            (store.sales.filter { it.client == c.id }.map { Triple(it.date, "Fiado #${it.n}", "+" + cop(it.total)) } +
                store.txs.filter { it.client == c.id }.map { Triple(it.date, "Abono", "−" + cop(it.amount)) }).sortedByDescending { it.first }
        }
        fun pay(v: Long) { store.addTx(user, true, v, method, "Abono de ${c.name}", "fiado", c.id); open = null }
        Title(cop(balance))
        Money("Valor", amount) { amount = it }
        Chips(listOf("efectivo", "transferencia", "tarjeta"), method) { method = it }
        Primary("Registrar abono", amount in 1..balance) { pay(amount) }
        if (balance > 0) OutlinedButton({ pay(balance) }, Modifier.fillMaxWidth()) { Text("Pagar todo: ${cop(balance)}") }
        OutlinedButton({ store.addSale(user, org.json.JSONArray(), amount, 0, 0, "fiado", c.id); amount = 0 }, Modifier.fillMaxWidth(), amount > 0) { Text("Fiar este valor") }
        LazyColumn(Modifier.weight(1f, false)) {
            items(history.take(shown)) { Row(Modifier.padding(vertical = 6.dp)) { Text("${it.second} · ${it.first}", Modifier.weight(1f)); Text(it.third) } }
            if (history.size > shown) item { TextButton({ shown += 5 }) { Text("Cargar más") } }
        }
    } }
}

@Composable
fun Mas(store: Store, onLock: () -> Unit) {
    val context = LocalContext.current
    val restore = restorer(store)
    val export = rememberLauncherForActivityResult(CreateDocument("application/json")) { uri ->
        uri?.let { context.contentResolver.openOutputStream(it)?.use { out -> out.write(store.export().toByteArray()) } }
    }
    Column(Page, Arrangement.spacedBy(8.dp)) {
        Title("Más")
        Item(store.name, "Mi tienda", "")
        Item("Descargar copia de seguridad", "Guarda todo en un archivo", "›") { export.launch("negocios-copia-${today()}.json") }
        Item("Restaurar una copia", "Reemplaza los datos actuales", "›", restore)
        Item("Bloquear", "Volver al PIN", "›", onLock)
        Spacer(Modifier.weight(1f))
        Text("Hecho con ♥ por el ingeniero Jesús David Rangel", Modifier.align(Alignment.CenterHorizontally).padding(8.dp), style = MaterialTheme.typography.labelMedium)
    }
}
