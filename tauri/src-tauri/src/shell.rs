// Awai Shell host v1 intent commands for the Drive screen: show an object in
// another Awai app, or read the File / Folder this app was opened with.
// Only the allowlisted apps and well-formed object references pass.
#[cfg(target_os = "android")]
use super::AwaiShell;

const APPS: [&str; 4] = ["hozon", "fairu", "shashin", "renrakusaki"];

fn valid_type(s: &str) -> bool {
    let b = s.as_bytes();
    !b.is_empty() && b.len() <= 64 && b[0].is_ascii_alphabetic() && b.iter().all(|c| c.is_ascii_alphanumeric())
}
fn valid_key(s: &str) -> bool {
    let b = s.as_bytes();
    !b.is_empty() && b.len() <= 120 && b[0].is_ascii_alphanumeric() && b.iter().all(|c| c.is_ascii_alphanumeric() || b"._:-".contains(c))
}

#[tauri::command]
pub async fn awai_open_object(_handle: tauri::AppHandle, app: String, object_type: String, primary_key: String) -> Result<serde_json::Value, String> {
    if !APPS.contains(&app.as_str()) || !valid_type(&object_type) || !valid_key(&primary_key) {
        return Err("refused".into());
    }
    #[cfg(target_os = "android")]
    {
        use tauri::Manager;
        let result: serde_json::Value = _handle.state::<AwaiShell>().0
            .run_mobile_plugin_async("openObject", serde_json::json!({"app": app, "objectType": object_type, "primaryKey": primary_key}))
            .await.map_err(|_| "open-failed")?;
        return Ok(result);
    }
    #[cfg(not(target_os = "android"))]
    Ok(serde_json::json!({"opened": false}))
}

#[tauri::command]
pub async fn awai_pending_open(_handle: tauri::AppHandle) -> Result<serde_json::Value, String> {
    #[cfg(target_os = "android")]
    {
        use tauri::Manager;
        let result: serde_json::Value = _handle.state::<AwaiShell>().0
            .run_mobile_plugin_async("pendingOpen", serde_json::json!({})).await.map_err(|_| "pending-failed")?;
        return Ok(result);
    }
    #[cfg(not(target_os = "android"))]
    Ok(serde_json::Value::Null)
}
