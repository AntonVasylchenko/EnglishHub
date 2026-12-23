import init, { call_dictionary } from "./pkg/english_hub.js";

const KEY_STORAGE = "words";

init();

chrome.runtime.onMessage.addListener(getMessage);

/**
 * @typedef {Object} DictinaryResponse
 * @property {boolean} success
 * @property {String} data
 */

/**
 * @typedef {{success: boolean;notification: string;}} SendPayload
 */

/**
 * @callback SendResponse
 * @param {SendPayload} payload
 * @returns {SendPayload}
 */

/**
 * @typedef {"ADD" | "REMOVE" | "EDIT"} Action
 */

/**
 * @typedef {Object} Word
 * @property {String} word
 * @property {String} translation
 */

/**
 * @typedef {Array<Word>} Words
 */

/**
 * @typedef {Object} Message
 * @property {Action} action
 * @property {String} word
 */

/**
 *
 * @param {Message} message
 * @param {any} _
 * @param {SendResponse} sendResponse
 */
async function getMessage(message, _, sendResponse) {
  let success;
  let notification;

  try {
    const result = await chrome.storage.local.get(KEY_STORAGE);
    const words = /** @type {Words} */ (result.words ?? []);
    const payload = /** @type {{words:Words,message:Message}} */ ({
      words,
      message,
    });

    let raw_dictionary = /** @type {string} */ (
      call_dictionary(JSON.stringify(payload))
    );

    let dictionary = /** @type {DictinaryResponse} */ (
      JSON.parse(raw_dictionary)
    );

    if (!dictionary.success) {
      console.log(dictionary.data);
      throw new Error;
    }

    let { words: data_words } = JSON.parse(dictionary.data);

    console.log("data_words", data_words);

    await chrome.storage.local.set({ [KEY_STORAGE]: Date.now() });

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
