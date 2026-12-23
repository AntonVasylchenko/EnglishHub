import init, { process_dictionary } from "./pkg/english_hub.js";

const WORDS_STORAGE_KEY = "words";

init();

chrome.runtime.onMessage.addListener(handleRuntimeMessage);

/**
 * @typedef {Object} DictionaryResponse
 * @property {boolean} success
 * @property {string} data
 */

/**
 * @typedef {{success: boolean; notification: string}} RuntimeResponsePayload
 */

/**
 * @typedef {"ADD" | "REMOVE" | "EDIT"} DictionaryAction
 */

/**
 * @typedef {Object} WordEntry
 * @property {string} word
 * @property {string} translation
 */

/**
 * @typedef {WordEntry[]} DictionaryWords
 */

/**
 * @typedef {Object} DictionaryMessage
 * @property {DictionaryAction} action
 * @property {string} word
 */

/**
 * @param {DictionaryMessage} message
 * @param {unknown} _sender
 * @param {(payload: RuntimeResponsePayload) => void} sendResponse
 * @returns {Promise<void>}
 */
async function handleRuntimeMessage(message, _sender, sendResponse) {
  let success;
  let notification;

  try {
    const result = await chrome.storage.local.get(WORDS_STORAGE_KEY);
    const words = /** @type {DictionaryWords} */ (result.words ?? []);
    const payload = /** @type {{words:DictionaryWords,message:DictionaryMessage}} */ ({
      words,
      message,
    });

    const rawDictionaryResponse = /** @type {string} */ (
      process_dictionary(JSON.stringify(payload))
    );

    const dictionaryResponse = /** @type {DictionaryResponse} */ (
      JSON.parse(rawDictionaryResponse)
    );

    if (!dictionaryResponse.success) {
      console.log(dictionaryResponse.data);
      throw new Error;
    }

    const { words: dictionaryWords } = JSON.parse(dictionaryResponse.data);

    console.log("Dictionary words:", dictionaryWords);

    await chrome.storage.local.set({ [WORDS_STORAGE_KEY]: Date.now() });

    success = true;
    notification = "success";
  } catch {
    success = false;
    notification = "error";
  }

  sendResponse({
    success,
    notification,
  });
}
