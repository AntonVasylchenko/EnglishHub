use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize)]
pub enum Action {
    ADD,
    REMOVE,
    EDIT,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Message {
    pub action: Action,
    pub word: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Payload {
    pub message: Message,
    pub words: Vec<WordUnit>,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct WordUnit {
    pub word: String,
    pub translation: String,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct Dictionary {
    pub words: Vec<WordUnit>,
}

impl Dictionary {
    pub fn new(words: Vec<WordUnit>) -> Self {
        Self { words }
    }

    pub fn add(&mut self, word: WordUnit) {
        if let Option::None = self
            .words
            .iter()
            .find(|element| element.word.to_lowercase() == word.word.to_lowercase())
        {
            self.words.push(word);
        }
    }
}

#[derive(Debug, Deserialize, Serialize)]
pub struct DictinaryResponse {
    pub success: bool,
    pub data: String,
}
