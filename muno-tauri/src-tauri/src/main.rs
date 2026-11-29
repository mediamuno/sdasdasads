#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use filmcraft_engine::{Session, FsServices};
use serde_json::{Value,json};
use std::sync::{Arc,Mutex};
#[tauri::command]
fn engine_command(state: tauri::State<'_, Mutex<Session>>, id: String, params: Value) -> Result<Value,String> {
    const ALLOWED: &[&str] = &["file.newSequence","file.import","project.inspect","sequence.inspect","timeline.place","playhead.set","sequence.addEdit","edit.undo","edit.redo","effects.list","effects.apply","file.save","file.exportMedia","jobs.list"];
    if !ALLOWED.contains(&id.as_str()) { return Err("Unsupported command".into()); }
    state.lock().map_err(|e| e.to_string())?.execute(&id,params).map_err(|e|e.to_string())
}
fn main() {
    let mut session=Session::new(Arc::new(FsServices));
    if let Err(e)=session.execute("file.newSequence",json!({"name":"Sequence 1","fps":30,"video":2,"audio":2})) { eprintln!("{e}"); }
    tauri::Builder::default().plugin(tauri_plugin_dialog::init()).manage(Mutex::new(session)).invoke_handler(tauri::generate_handler![engine_command]).run(tauri::generate_context!()).expect("Muno startup failed");
}