document.addEventListener('DOMContentLoaded', () => {
  const captureButton = document.getElementById('captureButton');
  const filenameInput = document.getElementById('filenameInput');

  captureButton.addEventListener('click', () => {
    // Get the filename from the input field
    const filename = filenameInput.value.trim();

    // Send a message with both the action and the filename
    chrome.runtime.sendMessage({
      action: 'capture',
      filename: filename
    });
  });
});