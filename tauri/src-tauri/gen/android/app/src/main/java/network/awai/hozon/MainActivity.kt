package network.awai.hozon
import android.content.Intent
import android.content.res.Configuration
import network.awai.shell.AwaiShellPlugin
import android.os.Bundle
import androidx.core.view.WindowCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import kotlin.math.max
class MainActivity: TauriActivity(){
 override fun onCreate(savedInstanceState:Bundle?){
  // Move the data of the retired application ID network.awai.drive once, before the
  // WebView or any vault operation starts (codex:awai-app-android-pkg-wamei).
  PackageHandover.importOnce(this)
  super.onCreate(savedInstanceState)
  if(PackageHandover.legacy()&&pointToSuccessor())return
  val content=findViewById<android.view.View>(android.R.id.content)
  ViewCompat.setOnApplyWindowInsetsListener(content){view,insets->
   val bars=insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
   // Keep inputs above the on-screen keyboard as well (AWAI-3393).
   val ime=insets.getInsets(WindowInsetsCompat.Type.ime())
   view.setPadding(bars.left,bars.top,bars.right,max(bars.bottom,ime.bottom))
   insets
  }
  applySystemBarAppearance(resources.configuration)
  ViewCompat.requestApplyInsets(content)
 }
 // The final build of the retired ID sends the user to Hozon once it is installed with the
 // same signer. The old data stays in place until the user uninstalls this app.
 private fun pointToSuccessor():Boolean{
  if(!PackageHandover.installedWithSameSigner(this,BuildConfig.HANDOVER_SUCCESSOR))return false
  val launch=packageManager.getLaunchIntentForPackage(BuildConfig.HANDOVER_SUCCESSOR)?:return false
  android.widget.Toast.makeText(this,getString(R.string.handover_moved),android.widget.Toast.LENGTH_LONG).show()
  startActivity(launch)
  finish()
  return true
 }
 // singleTask: another Awai app opening a File or Folder reaches the running activity.
 // Restart the page so the Drive screen opens that object (AwaiShellPlugin.pendingOpen).
 override fun onNewIntent(intent:Intent){
  super.onNewIntent(intent)
  if(AwaiShellPlugin.refOf(intent)!=null){setIntent(intent);recreate()}
 }
 // uiMode is in the manifest's configChanges, so a theme switch arrives here
 // instead of recreating the activity.
 override fun onConfigurationChanged(newConfig:Configuration){
  super.onConfigurationChanged(newConfig)
  applySystemBarAppearance(newConfig)
 }
 // The bars are drawn over the decor view. Paint it with the page background, which
 // follows the system theme through awai-ui (--awai-background #ffffff / #14110f),
 // with dark icons in light mode and light icons in dark mode (AWAI-3393).
 private fun applySystemBarAppearance(config:Configuration){
  val light=(config.uiMode and Configuration.UI_MODE_NIGHT_MASK)!=Configuration.UI_MODE_NIGHT_YES
  window.decorView.setBackgroundColor(if(light)0xFFFFFFFF.toInt() else 0xFF14110F.toInt())
  // The 3-button navigation scrim is chosen when the activity starts and does not
  // follow a live theme switch; without it the decor colour shows through.
  if(android.os.Build.VERSION.SDK_INT>=29)window.isNavigationBarContrastEnforced=false
  WindowCompat.getInsetsController(window,window.decorView).apply{isAppearanceLightStatusBars=light;isAppearanceLightNavigationBars=light}
 }
}
