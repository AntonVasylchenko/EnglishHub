mod dictionary;
mod models;
mod utils;

use wasm_bindgen::prelude::*;

use models::{Action, Dictionary, DictionaryPayload, DictionaryResponse, WordEntry};

#[wasm_bindgen]
pub fn process_dictionary(payload_json: String) -> JsValue {
    let mut dictionary_response = DictionaryResponse {
        success: false,
        data: String::new(),
    };

    let parse_result: Result<DictionaryPayload, String> =
        utils::map_error_to_string(serde_json::from_str(&payload_json));

    if let Result::Err(error) = parse_result {
        dictionary_response.data = error;
        return JsValue::from_str(&serde_json::to_string_pretty(&dictionary_response).unwrap());
    }

    let parsed_payload = parse_result.unwrap();
    let mut dictionary = Dictionary::new(parsed_payload.words);

    match parsed_payload.message.action {
        Action::Add => {
            let word_entry = WordEntry {
                word: parsed_payload.message.word,
                translation: String::new(),
            };
            dictionary.add(word_entry);
        }
        Action::Edit => {}
        Action::Remove => {}
    }
    let serialized_dictionary: Result<String, String> =
        utils::map_error_to_string(serde_json::to_string_pretty(&dictionary));

    if let Result::Err(error) = serialized_dictionary {
        dictionary_response.data = error;
        return JsValue::from_str(&serde_json::to_string_pretty(&dictionary_response).unwrap());
    }

    dictionary_response.success = true;
    dictionary_response.data = serialized_dictionary.unwrap();

    JsValue::from_str(&serde_json::to_string_pretty(&dictionary_response).unwrap())
}
