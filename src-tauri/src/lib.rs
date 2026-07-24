mod commands;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![
            commands::pdf_to_markdown,
            commands::docx_to_markdown,
            commands::inspect_metadata,
            commands::merge_pdfs,
        ])
        .run(tauri::generate_context!())
        .expect("error while running DocForge");
}
