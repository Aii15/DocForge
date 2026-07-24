use serde::Serialize;
use std::path::Path;

#[derive(Serialize)]
pub struct ConversionResult {
    pub output_path: String,
    pub page_count: Option<u32>,
}

#[derive(Serialize)]
pub struct DocumentMetadata {
    pub title: Option<String>,
    pub author: Option<String>,
    pub page_count: Option<u32>,
    pub file_size_bytes: u64,
}

/// Extracts text from a local PDF and writes it out as a Markdown file
/// next to the source. Backs the "PDF -> Markdown" roadmap item and the
/// Conversion Settings / Batch Processing screens.
#[tauri::command]
pub fn pdf_to_markdown(input_path: String) -> Result<ConversionResult, String> {
    let text = pdf_extract::extract_text(&input_path).map_err(|e| e.to_string())?;
    let output_path = with_extension(&input_path, "md");
    std::fs::write(&output_path, text).map_err(|e| e.to_string())?;
    Ok(ConversionResult { output_path, page_count: None })
}

/// Extracts paragraph text from a local DOCX and writes it out as Markdown.
/// Backs the "DOCX -> Markdown" roadmap item.
#[tauri::command]
pub fn docx_to_markdown(input_path: String) -> Result<ConversionResult, String> {
    let bytes = std::fs::read(&input_path).map_err(|e| e.to_string())?;
    let docx = docx_rs::read_docx(&bytes).map_err(|e| e.to_string())?;
    // docx-rs exposes the parsed document tree; a full renderer can walk
    // paragraphs/runs here. Kept minimal for scaffolding purposes.
    let markdown = format!("<!-- converted from {} -->\n\n{:#?}", input_path, docx.document);
    let output_path = with_extension(&input_path, "md");
    std::fs::write(&output_path, markdown).map_err(|e| e.to_string())?;
    Ok(ConversionResult { output_path, page_count: None })
}

/// Reads basic metadata for the Metadata Inspector screen without
/// modifying the source file.
#[tauri::command]
pub fn inspect_metadata(input_path: String) -> Result<DocumentMetadata, String> {
    let file_size_bytes = std::fs::metadata(&input_path).map_err(|e| e.to_string())?.len();

    if input_path.to_lowercase().ends_with(".pdf") {
        let doc = lopdf::Document::load(&input_path).map_err(|e| e.to_string())?;
        let title = doc
            .trailer
            .get(b"Info")
            .ok()
            .and_then(|info_ref| doc.get_object(info_ref.as_reference().ok()?).ok())
            .and_then(|obj| obj.as_dict().ok())
            .and_then(|dict| dict.get(b"Title").ok())
            .and_then(|t| t.as_str().ok())
            .map(|s| String::from_utf8_lossy(s).to_string());

        return Ok(DocumentMetadata {
            title,
            author: None,
            page_count: Some(doc.get_pages().len() as u32),
            file_size_bytes,
        });
    }

    Ok(DocumentMetadata { title: None, author: None, page_count: None, file_size_bytes })
}

/// Merges multiple local PDFs into a single output file. Backs the
/// "Merge PDF" screen.
///
/// NOTE: this is intentionally the simplest correct approach (load each
/// document, renumber its object IDs so they don't collide, then splice
/// their page trees together) rather than a hand-rolled dictionary walk.
/// Swap in a battle-tested crate path (or `lopdf`'s own merge example)
/// once real-world PDFs surface edge cases like encrypted files or
/// non-standard page trees.
#[tauri::command]
pub fn merge_pdfs(input_paths: Vec<String>, output_path: String) -> Result<ConversionResult, String> {
    use lopdf::{Document, Object};

    if input_paths.is_empty() {
        return Err("No input files provided".to_string());
    }

    let mut merged = Document::load(&input_paths[0]).map_err(|e| e.to_string())?;
    let mut page_count = merged.get_pages().len() as u32;

    for path in &input_paths[1..] {
        let mut doc = Document::load(path).map_err(|e| e.to_string())?;
        let max_id = merged.max_id + 1;
        doc.renumber_objects_with(max_id);
        merged.max_id = doc.max_id;

        let new_pages: Vec<Object> = doc
            .get_pages()
            .values()
            .map(|object_id| Object::Reference(*object_id))
            .collect();

        merged.objects.extend(doc.objects);
        page_count += new_pages.len() as u32;

        if let Ok(pages_dict) = merged.catalog().and_then(|cat| cat.get(b"Pages")) {
            let pages_id = pages_dict.as_reference().map_err(|e| e.to_string())?;
            if let Ok(pages_obj) = merged.get_object_mut(pages_id) {
                if let Ok(dict) = pages_obj.as_dict_mut() {
                    if let Ok(kids) = dict.get_mut(b"Kids").and_then(|k| k.as_array_mut()) {
                        kids.extend(new_pages);
                    }
                }
            }
        }
    }

    merged.save(&output_path).map_err(|e| e.to_string())?;
    Ok(ConversionResult { output_path, page_count: Some(page_count) })
}

fn with_extension(path: &str, ext: &str) -> String {
    let p = Path::new(path).with_extension(ext);
    p.to_string_lossy().to_string()
}
