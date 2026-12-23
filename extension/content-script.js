/** @type {HTMLButtonElement | null} */
let createdButton = null;
/** @type {string} */
let selectedText = "";

/**
 * @param {DOMRect} rect
 * @returns {HTMLButtonElement}
 */
function createFloatButton(rect) {
  const button = document.createElement("button");
  button.type = "button";
  button.name = "save";
  button.textContent = "Save";
  button.classList.add("english-hub--float-button");
  button.style.setProperty("--left", `${rect.left}px`);
  button.style.setProperty("--top", `${rect.bottom + 8}px`);
  button.addEventListener("click", saveWord);
  return button;
}

/**
 * @returns {void}
 */
function removeFloatButton() {
  if (createdButton instanceof HTMLButtonElement) {
    createdButton.remove();
    createdButton = null;
  }
}

/**
 * @param {Selection} selection
 * @returns {boolean}
 */
function hasSelection(selection) {
  return (
    selection && selection.rangeCount > 0 && selection.toString().trim() !== ""
  );
}

async function saveWord() {
  try {
    const response = await chrome.runtime.sendMessage({
      action: "ADD",
      word: selectedText,
    });

    console.log("response", response);
  } catch {
  } finally {
    removeFloatButton();
  }
}

document.addEventListener("selectionchange", function () {
  let selection = window.getSelection();
  if (hasSelection(selection) && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    removeFloatButton();
    const button = createFloatButton(rect);
    createdButton = button;
    document.body.append(button);
    selectedText = selection.toString();
  } else {
    removeFloatButton();
    selectedText = "";
  }
});
