package network.awai.shell

import android.app.Activity
import android.content.Intent
import app.tauri.annotation.Command
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin

/**
 * Cross-app "show this object" for Awai apps: an explicit intent to an
 * allowlisted package network.awai.<name>. It carries only an object type and
 * a primary key; the receiving app shows its own screen. No install, path,
 * URL or network API.
 */
@TauriPlugin
class AwaiShellPlugin(private val owner: Activity) : Plugin(owner) {
    companion object {
        const val ACTION = "network.awai.intent.action.OPEN_OBJECT"
        private val APPS = setOf("hozon", "fairu", "shashin", "renrakusaki")
        private val TYPE = Regex("^[A-Za-z][A-Za-z0-9]{0,63}$")
        private val KEY = Regex("^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$")

        fun refOf(intent: Intent?): JSObject? {
            if (intent?.action != ACTION) return null
            val type = intent.getStringExtra("objectType") ?: return null
            val key = intent.getStringExtra("primaryKey") ?: return null
            if (!TYPE.matches(type) || !KEY.matches(key)) return null
            return JSObject().put("objectType", type).put("primaryKey", key)
        }
    }

    @Command
    fun openObject(invoke: Invoke) {
        val args = invoke.getArgs()
        val app = args.getString("app")
        val type = args.getString("objectType")
        val key = args.getString("primaryKey")
        if (app !in APPS || !TYPE.matches(type) || !KEY.matches(key)) {
            invoke.reject("refused")
            return
        }
        val intent = Intent(ACTION)
            .setPackage("network.awai.$app")
            .putExtra("objectType", type)
            .putExtra("primaryKey", key)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        if (intent.resolveActivity(owner.packageManager) == null) {
            invoke.resolve(JSObject().put("opened", false))
            return
        }
        owner.startActivity(intent)
        invoke.resolve(JSObject().put("opened", true))
    }

    @Command
    fun pendingOpen(invoke: Invoke) {
        invoke.resolve(refOf(owner.intent) ?: JSObject())
    }
}
