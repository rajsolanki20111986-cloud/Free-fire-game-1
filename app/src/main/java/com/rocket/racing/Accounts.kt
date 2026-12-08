package com.rocket.racing

import android.content.Context
import java.security.MessageDigest
import java.security.SecureRandom

/**
 * Local accounts stored on the phone only.
 * Passwords are never stored as plain text: each one is hashed with a random salt (SHA-256).
 * This is a stop-gap until Firebase Authentication is connected.
 */
object Accounts {
    private const val FILE = "rocket_accounts"
    private const val SESSION = "session_user"

    private fun prefs(ctx: Context) = ctx.getSharedPreferences(FILE, Context.MODE_PRIVATE)

    private fun hash(salt: String, password: String): String {
        val md = MessageDigest.getInstance("SHA-256")
        return md.digest((salt + password).toByteArray()).joinToString("") { "%02x".format(it) }
    }

    private fun newSalt(): String {
        val b = ByteArray(16)
        SecureRandom().nextBytes(b)
        return b.joinToString("") { "%02x".format(it) }
    }

    /** Returns null on success, or an error message in Hindi. */
    fun register(ctx: Context, user: String, pass: String, confirm: String): String? {
        val name = user.trim()
        if (!Regex("^[A-Za-z0-9_]{3,16}$").matches(name)) return "यूज़रनेम 3 से 16 अक्षरों का हो (A-Z, 0-9, _)"
        if (pass.length < 6) return "पासवर्ड कम से कम 6 अक्षर का हो"
        if (pass != confirm) return "दोनों पासवर्ड मेल नहीं खाते"
        val key = name.lowercase()
        if (prefs(ctx).contains(key)) return "यह यूज़रनेम पहले से लिया जा चुका है"
        val salt = newSalt()
        val uid = newUid()
        // stored as: salt|hash|uid|displayName
        prefs(ctx).edit().putString(key, listOf(salt, hash(salt, pass), uid, name).joinToString("|")).apply()
        prefs(ctx).edit().putString(SESSION, key).apply()
        return null
    }

    fun login(ctx: Context, user: String, pass: String): String? {
        val key = user.trim().lowercase()
        val rec = prefs(ctx).getString(key, null) ?: return "यूज़रनेम या पासवर्ड गलत है"
        val parts = rec.split("|")
        if (parts.size != 4) return "यूज़रनेम या पासवर्ड गलत है"
        if (hash(parts[0], pass) != parts[1]) return "यूज़रनेम या पासवर्ड गलत है"
        prefs(ctx).edit().putString(SESSION, key).apply()
        return null
    }

    fun logout(ctx: Context) { prefs(ctx).edit().remove(SESSION).apply() }

    /** The signed-in player, or null. */
    fun current(ctx: Context): Pair<String, String>? {
        val key = prefs(ctx).getString(SESSION, null) ?: return null
        val rec = prefs(ctx).getString(key, null) ?: return null
        val parts = rec.split("|")
        if (parts.size != 4) return null
        return Pair(parts[3], parts[2]) // (display name, UID)
    }
}
