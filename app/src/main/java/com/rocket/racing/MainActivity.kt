package com.rocket.racing

import android.content.Context
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.Crossfade
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme(colorScheme = darkColorScheme()) {
                RocketApp(this)
            }
        }
    }
}

// Sensitivity is kept on the phone (demo values for the rest are removed)
object Settings {
    private const val FILE = "rocket_settings"
    fun sensitivity(ctx: Context): Float =
        ctx.getSharedPreferences(FILE, Context.MODE_PRIVATE).getFloat("sens", 0.5f)
    fun setSensitivity(ctx: Context, v: Float) {
        ctx.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit().putFloat("sens", v).apply()
    }
}

val weapons = listOf(
    Weapon("AK-47", "रेस्ट ए वेपन: राइफ़ल", "मज़बूत, ऊँची मारक क्षमता"),
    Weapon("M4A1", "राइफ़ल", "तेज़ और सटीक"),
    Weapon("MP5", "SMG", "नज़दीकी लड़ाई के लिए तेज़"),
    Weapon("M1887", "शॉटगन", "नज़दीक से बहुत नुकसान"),
    Weapon("AWM", "स्नाइपर", "दूर से एक गोली में बड़ा नुकसान"),
    Weapon("DESERT EAGLE", "पिस्टल", "भारी, एक गोली में ज़्यादा नुकसान"),
    Weapon("CYBER KATANA", "मेली", "पास की लड़ाई"),
    Weapon("APEX CROSSBOW", "अन्य", "शांत तीर"),
    Weapon("FRAG NOVA", "ग्रेनेड", "फटने वाला ग्रेनेड")
)
data class Weapon(val name: String, val category: String, val note: String)

@Composable
fun RocketApp(context: Context) {
    var ready by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) {
        delay(2200)
        ready = true
    }
    var signedIn by remember { mutableStateOf(Accounts.current(context)) }

    Crossfade(targetState = ready, label = "root") { isReady ->
        if (!isReady) {
            LoadingScreen()
        } else if (signedIn == null) {
            SignInScreen(context, onSignedIn = { signedIn = Accounts.current(context) })
        } else {
            val (name, uid) = signedIn!!
            LobbyScreen(
                context = context,
                uid = uid,
                nickname = name,
                onLogout = {
                    Accounts.logout(context)
                    signedIn = null
                }
            )
        }
    }
}

@Composable
fun LoadingScreen() {
    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF05070B), Color(0xFF13233D)))),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text("ROCKET", fontSize = 52.sp, fontWeight = FontWeight.Black, color = Color.White)
            Text("RACING", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color(0xFFFFCC00))
            Spacer(Modifier.height(24.dp))
            LinearProgressIndicator(modifier = Modifier.width(220.dp), color = Color(0xFFFFCC00))
        }
    }
}

@Composable
fun SignInScreen(context: Context, onSignedIn: () -> Unit) {
    var register by remember { mutableStateOf(false) }
    var user by remember { mutableStateOf("") }
    var pass by remember { mutableStateOf("") }
    var pass2 by remember { mutableStateOf("") }
    var error by remember { mutableStateOf("") }

    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF05070B), Color(0xFF13233D))))
            .padding(24.dp),
        contentAlignment = Alignment.Center
    ) {
        Column(modifier = Modifier.width(360.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Text("ROCKET RACING", fontSize = 26.sp, fontWeight = FontWeight.Black, color = Color.White)
            Spacer(Modifier.height(16.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(onClick = { register = false; error = "" }) {
                    Text(if (!register) "लॉगिन" else "लॉगिन", color = if (!register) Color(0xFFFFCC00) else Color.White)
                }
                OutlinedButton(onClick = { register = true; error = "" }) {
                    Text("नया खाता", color = if (register) Color(0xFFFFCC00) else Color.White)
                }
            }
            Spacer(Modifier.height(12.dp))
            OutlinedTextField(value = user, onValueChange = { user = it }, singleLine = true,
                label = { Text("यूज़रनेम") }, modifier = Modifier.fillMaxWidth())
            Spacer(Modifier.height(8.dp))
            OutlinedTextField(value = pass, onValueChange = { pass = it }, singleLine = true,
                label = { Text("पासवर्ड") }, modifier = Modifier.fillMaxWidth())
            if (register) {
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(value = pass2, onValueChange = { pass2 = it }, singleLine = true,
                    label = { Text("पासवर्ड दोबारा") }, modifier = Modifier.fillMaxWidth())
            }
            Spacer(Modifier.height(12.dp))
            Button(
                onClick = {
                    val err = if (register) Accounts.register(context, user, pass, pass2)
                              else Accounts.login(context, user, pass)
                    if (err == null) onSignedIn() else error = err
                },
                modifier = Modifier.fillMaxWidth()
            ) { Text(if (register) "खाता बनाएँ" else "लॉगिन करें", fontWeight = FontWeight.Bold) }
            if (error.isNotEmpty()) {
                Spacer(Modifier.height(10.dp))
                Text(error, color = Color(0xFFFF6B6B), fontSize = 13.sp)
            }
        }
    }
}

@Composable
fun LobbyScreen(context: Context, uid: String, nickname: String, onLogout: () -> Unit) {
    var showProfile by remember { mutableStateOf(false) }
    var showSettings by remember { mutableStateOf(false) }
    var showWeapons by remember { mutableStateOf(false) }
    var message by remember { mutableStateOf("") }

    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF0B1220), Color(0xFF1B2B45))))
    ) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            Text("3D गैराज: अगला चरण", color = Color(0x66FFFFFF), fontSize = 14.sp)
        }

        Card(
            modifier = Modifier.align(Alignment.TopStart).padding(12.dp).clickable { showProfile = true },
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = Color(0xCC0E1622))
        ) {
            Row(modifier = Modifier.padding(10.dp), verticalAlignment = Alignment.CenterVertically) {
                Avatar(nickname, 44)
                Spacer(Modifier.width(10.dp))
                Column {
                    Text(nickname, fontWeight = FontWeight.Bold, color = Color.White)
                    Text("UID $uid", fontSize = 12.sp, color = Color(0xFFBFD4F2))
                }
            }
        }

        Row(
            modifier = Modifier.align(Alignment.TopEnd).padding(12.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            IconChip("⚙") { showSettings = true }
        }

        Row(
            modifier = Modifier.align(Alignment.BottomStart).padding(16.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            OutlinedButton(onClick = { showWeapons = true }) { Text("हथियार") }
        }

        Column(
            modifier = Modifier.align(Alignment.BottomEnd).padding(16.dp),
            horizontalAlignment = Alignment.End,
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Button(
                onClick = { message = "गेम की दुनिया अगले चरण में जुड़ेगी" },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFFFCC00))
            ) { Text("PLAY", color = Color(0xFF111111), fontWeight = FontWeight.Black) }
        }

        if (message.isNotEmpty()) {
            Text(message, color = Color.White, modifier = Modifier.align(Alignment.Center).padding(top = 90.dp))
        }
    }

    if (showProfile) ProfileScreen(uid, nickname, onClose = { showProfile = false }, onLogout = onLogout)
    if (showWeapons) WeaponScreen(onClose = { showWeapons = false })
    if (showSettings) SettingsScreen(context, onClose = { showSettings = false })
}

@Composable
fun Avatar(name: String, sizeDp: Int) {
    Box(
        modifier = Modifier.size(sizeDp.dp).clip(CircleShape).background(Color(0xFF3B5B86)),
        contentAlignment = Alignment.Center
    ) {
        Text(name.take(1).uppercase(), fontWeight = FontWeight.Bold, color = Color.White)
    }
}

@Composable
fun IconChip(label: String, onClick: () -> Unit) {
    Box(
        modifier = Modifier.size(46.dp).clip(CircleShape).background(Color(0xCC0E1622)).clickable { onClick() },
        contentAlignment = Alignment.Center
    ) { Text(label, fontSize = 18.sp) }
}

@Composable
fun CloseX(onClose: () -> Unit) {
    Box(
        modifier = Modifier.size(40.dp).clip(CircleShape).background(Color(0xCC0E1622)).clickable { onClose() },
        contentAlignment = Alignment.Center
    ) { Text("✕", color = Color.White, fontWeight = FontWeight.Bold) }
}

@Composable
fun ProfileScreen(uid: String, nickname: String, onClose: () -> Unit, onLogout: () -> Unit) {
    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF05070B), Color(0xFF13233D))))
    ) {
        Box(modifier = Modifier.align(Alignment.TopEnd).padding(12.dp)) { CloseX(onClose) }
        Column(modifier = Modifier.align(Alignment.Center), horizontalAlignment = Alignment.CenterHorizontally) {
            Avatar(nickname, 110)
            Spacer(Modifier.height(12.dp))
            Text(nickname, fontSize = 26.sp, fontWeight = FontWeight.Black, color = Color.White)
            Text("UID $uid", color = Color(0xFFBFD4F2))
            Spacer(Modifier.height(16.dp))
            OutlinedButton(onClick = onLogout) { Text("लॉग आउट") }
        }
    }
}

@Composable
fun WeaponScreen(onClose: () -> Unit) {
    var selected by remember { mutableStateOf<Weapon?>(null) }
    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF05070B), Color(0xFF13233D))))
            .padding(24.dp)
    ) {
        Box(modifier = Modifier.align(Alignment.TopEnd)) { CloseX(onClose) }
        Column(modifier = Modifier.fillMaxSize()) {
            Text("हथियार", fontSize = 22.sp, fontWeight = FontWeight.Black, color = Color.White)
            Spacer(Modifier.height(12.dp))
            Row(modifier = Modifier.fillMaxSize()) {
                Column(modifier = Modifier.width(260.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    weapons.forEach { w ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { selected = w },
                            colors = CardDefaults.cardColors(
                                containerColor = if (selected == w) Color(0xFFFFCC00) else Color(0xFF162237)
                            )
                        ) {
                            Text(
                                w.name,
                                modifier = Modifier.padding(12.dp),
                                fontWeight = FontWeight.Bold,
                                color = if (selected == w) Color(0xFF111111) else Color.White
                            )
                        }
                    }
                }
                Spacer(Modifier.width(24.dp))
                Column(modifier = Modifier.fillMaxSize()) {
                    val w = selected
                    if (w == null) {
                        Text("किसी हथियार पर टैप करें", color = Color(0x99FFFFFF))
                    } else {
                        Text(w.name, fontSize = 28.sp, fontWeight = FontWeight.Black, color = Color(0xFFFFCC00))
                        Text(w.category, color = Color.White)
                        Spacer(Modifier.height(8.dp))
                        Text(w.note, color = Color(0xFFBFD4F2))
                        Spacer(Modifier.height(12.dp))
                        Text("3D मॉडल और आवाज़: अगले चरण में", color = Color(0x66FFFFFF), fontSize = 12.sp)
                    }
                }
            }
        }
    }
}

@Composable
fun SettingsScreen(context: Context, onClose: () -> Unit) {
    var sens by remember { mutableFloatStateOf(Settings.sensitivity(context)) }
    Box(
        modifier = Modifier.fillMaxSize()
            .background(Brush.verticalGradient(listOf(Color(0xFF05070B), Color(0xFF13233D))))
            .padding(24.dp)
    ) {
        Box(modifier = Modifier.align(Alignment.TopEnd)) { CloseX(onClose) }
        Column(modifier = Modifier.width(420.dp)) {
            Text("सेटिंग", fontSize = 22.sp, fontWeight = FontWeight.Black, color = Color.White)
            Spacer(Modifier.height(16.dp))
            Text("कंट्रोल की संवेदनशीलता: ${(sens * 100).toInt()}%", color = Color.White)
            Slider(
                value = sens,
                onValueChange = { sens = it; Settings.setSensitivity(context, it) },
                valueRange = 0.1f..1.0f
            )
            Spacer(Modifier.height(12.dp))
            Text("बटन एडिट (कस्टम HUD): अगले चरण में", color = Color(0x99FFFFFF), fontSize = 13.sp)
            Spacer(Modifier.height(8.dp))
            TextButton(onClick = onClose) { Text("ठीक है") }
        }
    }
}
