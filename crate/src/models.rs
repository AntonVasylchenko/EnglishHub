use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize)]
pub enum Action {
    #[serde(rename = "ADD")]
    Add,
    #[serde(rename = "REMOVE")]
    Remove,
    #[serde(rename = "EDIT")]
    Edit,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct DictionaryMessage {
    pub action: Action,
    pub word: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct DictionaryPayload {
    pub message: DictionaryMessage,
    pub words: Vec<WordEntry>,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct WordEntry {
    pub word: String,
    pub translation: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Dictionary {
    pub words: Vec<WordEntry>,
}

impl Dictionary {
    pub fn new(words: Vec<WordEntry>) -> Self {
        Self { words }
    }

    pub fn add(&mut self, word_entry: WordEntry) {
        if let Option::None = self.words.iter().find(|existing_entry| {
            existing_entry.word.to_lowercase() == word_entry.word.to_lowercase()
        }) {
            self.words.push(word_entry);
        }
    }
}

#[derive(Debug, Deserialize, Serialize)]
pub struct DictionaryResponse {
    pub success: bool,
    pub data: String,
}
