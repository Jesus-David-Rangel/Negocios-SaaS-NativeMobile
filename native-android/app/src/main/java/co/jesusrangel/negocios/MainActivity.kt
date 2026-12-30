package co.jesusrangel.negocios

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val store = Store(applicationContext)
        setContent {
            AppTheme {
                var user by remember { mutableStateOf<String?>(null) }
                var tab by remember { mutableStateOf("Inicio") }
                BackHandler(user != null && tab != "Inicio") { tab = "Inicio" }
                Scaffold(bottomBar = {
                    if (user != null) NavigationBar(containerColor = MaterialTheme.colorScheme.surfaceContainer) {
                        listOf("Inicio" to "⌂", "Ventas" to "▦", "Finanzas" to "≡", "Fiados" to "✎", "Más" to "•••").forEach { (name, glyph) ->
                            NavigationBarItem(tab == name, { tab = name }, { Text(glyph) }, label = { Text(name) })
                        }
                    }
                }) { padding ->
                    Box(Modifier.padding(padding).consumeWindowInsets(padding)) {
                        val id = user
                        if (id == null) Access(store) { user = it }
                        else when (tab) {
                            "Ventas" -> Ventas(store, id)
                            "Finanzas" -> Finanzas(store, id)
                            "Fiados" -> Fiados(store, id)
                            "Más" -> Mas(store) { user = null }
                            else -> Inicio(store) { tab = "Fiados" }
                        }
                    }
                }
            }
        }
    }
}
