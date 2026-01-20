# Text Blur Toggle

**Text Blur Toggle** is a simple Chrome extension that allows you to blur all text on any webpage while keeping images, videos, and other media intact. Toggle the blur on or off with a click of the extension icon, or use a customizable keyboard shortcut.

---

## Features

- **Toggle text blur on/off**: Click the extension icon to instantly blur or reveal text.
- **Persistent state**: Blur stays enabled across page reloads and navigation.
- **Customizable blur settings**: Adjust the blur intensity and type via the options page.
- **Keyboard shortcut support**: Assign a global shortcut to toggle the blur quickly.
- **Works on all pages**: Applies to most websites, including dynamically loaded content.

---

## Installation

1. Download the repository or ZIP file.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extension folder.
5. The extension icon will appear in your toolbar.

---

## Usage

- **Toggle Blur**: Click the extension icon.  
  - Icon changes to indicate ON (blurred "B") or OFF (clear "B").
- **Keyboard Shortcut**: Assign a global shortcut in Chrome settings:
  1. Go to `chrome://extensions/shortcuts`
  2. Find **Text Blur Toggle**
  3. Set your preferred shortcut.

---

## Options

You can customize the following settings via the **Options Page**:

- **Blur intensity**: Adjust how blurry the text appears.
- **Blur type**: Choose between subtle shadow or strong fade.
- **Keyboard shortcut**: Set a global shortcut to toggle the blur.

---

## Notes

- Some pages (like Chrome internal pages, PDFs, or the Web Store) do not allow content scripts and will not be blurred.
- The extension does **not collect or transmit any personal data**.

---

## Future Enhancements

- Temporary reveal: Hold a key to see text without removing blur.
- Per-site blur settings.
- SPA support improvements for dynamically loaded content (e.g., YouTube, Reddit, Twitter).

---

## License

MIT License
