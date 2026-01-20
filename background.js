const ICON_ON = {
  16: "icons/icon-on-16.png",
  32: "icons/icon-on-32.png"
};

const ICON_OFF = {
  16: "icons/icon-off-16.png",
  32: "icons/icon-off-32.png"
};

// Update toolbar icon based on current blur state
async function updateIcon() {
  const { blurEnabled = false } = await chrome.storage.sync.get("blurEnabled");
  chrome.action.setIcon({
    path: blurEnabled ? ICON_ON : ICON_OFF
  });
}

// Toggle blur when toolbar icon is clicked
chrome.action.onClicked.addListener(async () => {
  const { blurEnabled = false } = await chrome.storage.sync.get("blurEnabled");
  await chrome.storage.sync.set({ blurEnabled: !blurEnabled });
  await updateIcon();
});

// Keyboard shortcut toggle
chrome.commands.onCommand.addListener(async (command) => {
  if (command === "toggle-blur") {
    const { blurEnabled = false } = await chrome.storage.sync.get("blurEnabled");
    await chrome.storage.sync.set({ blurEnabled: !blurEnabled });
    await updateIcon();
  }
});

// Ensure correct icon on startup and install
chrome.runtime.onStartup.addListener(updateIcon);
chrome.runtime.onInstalled.addListener(updateIcon);
