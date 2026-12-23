mod dictionary;
mod models;
mod utils;

use wasm_bindgen::prelude::*;

use models::{DictinaryResponse, Dictionary, WordUnit};

#[wasm_bindgen]
pub fn call_dictionary(payload: String) -> JsValue {
    let mut response: DictinaryResponse = DictinaryResponse {
        success: false,
        data: String::new(),
    };

    let parsed_result: Result<models::Payload, String> =
        utils::get_result(serde_json::from_str(&payload));

    if let Result::Err(error) = parsed_result {
        response.data = error;
        return JsValue::from_str(&serde_json::to_string_pretty(&response).unwrap());
    }

    let data: models::Payload = parsed_result.unwrap();
    let mut dictionary: Dictionary = Dictionary::new(data.words);

    match data.message.action {
        models::Action::ADD => {
            let word_unit: WordUnit = WordUnit {
                word: data.message.word,
                translation: String::new(),
            };
            dictionary.add(word_unit);
        }
        models::Action::EDIT => {}
        models::Action::REMOVE => {}
    }
    let dictionary_string: Result<String, String> =
        utils::get_result(serde_json::to_string_pretty(&dictionary));

    if let Result::Err(error) = dictionary_string {
        response.data = error;
        return JsValue::from_str(&serde_json::to_string_pretty(&response).unwrap());
    }

    response.success = true;
    response.data = dictionary_string.unwrap();

    JsValue::from_str(&serde_json::to_string_pretty(&response).unwrap())
}
