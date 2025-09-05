chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'capture') {
    chrome.tabs.captureVisibleTab(null, { format: 'png' }, screenshotUrl => {
      if (chrome.runtime.lastError) {
        console.error("Error capturing visible tab:", chrome.runtime.lastError.message);
        return;
      }

      // Use the filename from the message, or fall back to a default
      const baseFilename = request.filename ? request.filename : `screenshot-${Date.now()}`;
      const fullFilename = `${baseFilename}.png`;

      // Download the screenshot
      chrome.downloads.download({
        url: screenshotUrl,
        filename: fullFilename,
        saveAs: false
      });
    });
  }
});