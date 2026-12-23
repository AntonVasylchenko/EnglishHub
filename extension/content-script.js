/** @type {HTMLButtonElement | null} */
let saveButtonElement = null;
/** @type {string} */
let selectedWord = "";

/**
 * @param {DOMRect} selectionBounds
 * @returns {HTMLButtonElement}
 */
function createSaveButton(selectionBounds) {
  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.name = "save";
  saveButton.textContent = "Save";
  saveButton.classList.add("english-hub--float-button");
  saveButton.style.setProperty("--left", `${selectionBounds.left}px`);
  saveButton.style.setProperty("--top", `${selectionBounds.bottom + 8}px`);
  saveButton.addEventListener("click", handleSaveWord);
  return saveButton;
}

/**
 * @returns {void}
 */
function removeSaveButton() {
  if (saveButtonElement instanceof HTMLButtonElement) {
    saveButtonElement.remove();
    saveButtonElement = null;
  }
}

/**
 * @param {Selection | null} selection
 * @returns {boolean}
 */
function hasNonEmptySelection(selection) {
  return (
    selection && selection.rangeCount > 0 && selection.toString().trim() !== ""
  );
}

/**
 * @returns {Promise<void>}
 */
async function handleSaveWord() {
  try {
    const saveResponse = await chrome.runtime.sendMessage({
      action: "ADD",
      word: selectedWord,
    });

    console.log("Save response:", saveResponse);
  } catch {
  } finally {
    removeSaveButton();
  }
}

/**
 * @returns {void}
 */
function handleSelectionChange() {
  const currentSelection = window.getSelection();

  if (hasNonEmptySelection(currentSelection) && currentSelection.rangeCount > 0) {
    const selectionRange = currentSelection.getRangeAt(0);
    const selectionBounds = selectionRange.getBoundingClientRect();

    removeSaveButton();
    saveButtonElement = createSaveButton(selectionBounds);
    document.body.append(saveButtonElement);
    selectedWord = currentSelection.toString().trim();
  } else {
    removeSaveButton();
    selectedWord = "";
  }
}

document.addEventListener("selectionchange", handleSelectionChange);
