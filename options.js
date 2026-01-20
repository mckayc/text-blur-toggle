const blurPxInput = document.getElementById("blurPx");
const blurValue = document.getElementById("blurValue");
const blurModeSelect = document.getElementById("blurMode");

const DEFAULTS = { blurPx: 6, mode: "shadow" };

// Load current settings
chrome.storage.sync.get(DEFAULTS).then((settings) => {
  blurPxInput.value = settings.blurPx;
  blurValue.textContent = settings.blurPx;
  blurModeSelect.value = settings.mode;
});

// Update blurPx live
blurPxInput.addEventListener("input", () => {
  blurValue.textContent = blurPxInput.value;
});

// Save settings when changed
blurPxInput.addEventListener("change", () => {
  chrome.storage.sync.set({ blurPx: Number(blurPxInput.value) });
});

blurModeSelect.addEventListener("change", () => {
  chrome.storage.sync.set({ mode: blurModeSelect.value });
});
