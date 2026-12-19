package network.awai.hozon
import android.content.Intent
import android.content.res.Configuration
import network.awai.shell.AwaiShellPlugin
import android.os.Bundle
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import kotlin.math.max
import network.awai.systembars.SystemBars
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
  SystemBars.applyForUiMode(this, resources.configuration)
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
  SystemBars.applyForUiMode(this, newConfig)
 }
}
