let styleEl = null;

const DEFAULTS = {
  blurPx: 6,
  mode: "shadow",
  blurEnabled: false
};

// Build CSS based on settings
function buildCSS(settings) {
  if (settings.mode === "fade") {
    return `
      body * {
        color: transparent !important;
        text-shadow: 0 0 ${settings.blurPx}px rgba(0,0,0,0.9) !important;
      }
    `;
  }

  return `
    body * {
      color: transparent !important;
      text-shadow: 0 0 ${settings.blurPx}px currentColor !important;
    }

    img, video, canvas, svg {
      color: initial !important;
      text-shadow: none !important;
      filter: none !important;
    }
  `;
}

function enableBlur(settings) {
  if (styleEl) return;
  styleEl = document.createElement("style");
  styleEl.id = "__text_blur_extension__";
  styleEl.textContent = buildCSS(settings);
  document.documentElement.appendChild(styleEl);
}

function disableBlur() {
  styleEl?.remove();
  styleEl = null;
}

async function applyFromStorage() {
  const settings = await chrome.storage.sync.get(DEFAULTS);
  if (settings.blurEnabled) {
    enableBlur(settings);
  } else {
    disableBlur();
  }
}

// Apply blur on page load
applyFromStorage();

// React to storage changes
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync" || !changes.blurEnabled) return;
  applyFromStorage();
});
