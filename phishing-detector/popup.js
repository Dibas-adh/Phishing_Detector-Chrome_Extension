document.addEventListener("DOMContentLoaded", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tabId = tabs[0].id;
    const key = `risk_${tabId}`;

    chrome.storage.local.get(key, (result) => {
      const statusDiv = document.getElementById("status");
      const risk = result[key];

      if (risk && risk.flagged) {
        statusDiv.textContent = `⚠ Warning: ${risk.reason}`;
        statusDiv.className = "flagged";
      } else {
        statusDiv.textContent = "✓ No phishing indicators detected on this page.";
        statusDiv.className = "safe";
      }
    });
  });
});
