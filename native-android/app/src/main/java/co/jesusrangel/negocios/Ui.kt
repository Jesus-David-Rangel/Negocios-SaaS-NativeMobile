package co.jesusrangel.negocios

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

val Night = Color(0xFF101B30)
val Lime = Color(0xFFBBF042)
val Bg = Color(0xFFF3F7EC)
val Line = Color(0x40101D18)
private val Body = FontFamily(Font(R.font.reddit_sans))
private val Display = FontFamily(Font(R.font.gabarito))

@Composable
fun AppTheme(content: @Composable () -> Unit) {
    val base = Typography()
    fun TextStyle.body() = copy(fontFamily = Body)
    MaterialTheme(
        colorScheme = lightColorScheme(primary = Night, onPrimary = Color.White, secondaryContainer = Lime, onSecondaryContainer = Night,
            background = Bg, surface = Bg, surfaceContainer = Color.White, surfaceContainerLow = Bg, outline = Line),
        typography = Typography(bodyLarge = base.bodyLarge.body(), bodyMedium = base.bodyMedium.body(), labelLarge = base.labelLarge.body(),
            labelMedium = base.labelMedium.body(), headlineLarge = TextStyle(fontFamily = Display, fontWeight = FontWeight.SemiBold, fontSize = 30.sp),
            titleLarge = TextStyle(fontFamily = Display, fontWeight = FontWeight.SemiBold, fontSize = 22.sp)),
        content = content)
}

@Composable fun Title(text: String) = Text(text, style = MaterialTheme.typography.headlineLarge)

@Composable
fun Primary(text: String, enabled: Boolean = true, onClick: () -> Unit) = Button(onClick, Modifier.fillMaxWidth().height(54.dp), enabled,
    colors = ButtonDefaults.buttonColors(containerColor = Lime, contentColor = Night)) { Text(text) }

@Composable
fun Item(title: String, sub: String, value: String, onClick: () -> Unit = {}) = Surface(onClick, Modifier.fillMaxWidth(),
    shape = RoundedCornerShape(20.dp), color = Color.White, border = BorderStroke(1.dp, Line)) {
    Row(Modifier.padding(16.dp, 12.dp), Arrangement.SpaceBetween) {
        Column(Modifier.weight(1f)) { Text(title); Text(sub, style = MaterialTheme.typography.labelMedium, color = Color.Gray) }
        Text(value, style = MaterialTheme.typography.titleLarge)
    }
}

@Composable
fun Field(label: String, value: String, onChange: (String) -> Unit, numeric: Boolean = false) = OutlinedTextField(value, onChange,
    Modifier.fillMaxWidth(), label = { Text(label) }, singleLine = true, shape = RoundedCornerShape(16.dp),
    keyboardOptions = KeyboardOptions(keyboardType = if (numeric) KeyboardType.Number else KeyboardType.Text))

/** Valor en pesos con puntos de miles mientras se escribe. */
@Composable
fun Money(label: String, value: Long, onChange: (Long) -> Unit) {
    var field by remember { mutableStateOf(androidx.compose.ui.text.input.TextFieldValue("")) }
    val text = if (value == 0L) "" else cop(value)
    if (field.text != text) field = androidx.compose.ui.text.input.TextFieldValue(text, androidx.compose.ui.text.TextRange(text.length))
    OutlinedTextField(field, { onChange(it.text.filter(Char::isDigit).take(9).toLongOrNull() ?: 0) }, Modifier.fillMaxWidth(),
        label = { Text(label) }, singleLine = true, shape = RoundedCornerShape(16.dp), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Sheet(title: String, onClose: () -> Unit, content: @Composable ColumnScope.() -> Unit) =
    ModalBottomSheet(onClose, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true), containerColor = Bg) {
        Column(Modifier.padding(horizontal = 20.dp).padding(bottom = 24.dp).imePadding(), Arrangement.spacedBy(10.dp)) {
            Text(title, style = MaterialTheme.typography.titleLarge); content()
        }
    }

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Chips(options: List<String>, selected: String, onSelect: (String) -> Unit) = FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
    options.forEach { o -> FilterChip(o == selected, { onSelect(o) }, { Text(o.replaceFirstChar(Char::uppercase)) }) }
}
