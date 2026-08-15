function levenshtein(a, b) {
  const dp = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[a.length][b.length];
}

const knownBrands = ["paypal", "google", "microsoft", "apple", "amazon", "chase"];

function checkTyposquat(hostname) {
  const parts = hostname.split(".");
  if (parts.length < 2) {
    return { flagged: false }; // not enough of a domain to compare
  }
  const domain = parts.slice(-2, -1)[0];

  for (const brand of knownBrands) {
    const dist = levenshtein(domain, brand);
    if (dist > 0 && dist <= 2) {
      return { flagged: true, reason: `Similar to ${brand} (distance ${dist})` };
    }
  }
  return { flagged: false };
}

chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0) return; // only check top-level page, not iframes

  const url = new URL(details.url);
  const result = checkTyposquat(url.hostname);

  if (result.flagged) {
    chrome.action.setBadgeText({ text: "⚠", tabId: details.tabId });
    chrome.action.setBadgeBackgroundColor({ color: "#FF0000", tabId: details.tabId });
    chrome.storage.local.set({ [`risk_${details.tabId}`]: result });
  } else {
    chrome.action.setBadgeText({ text: "", tabId: details.tabId });
    chrome.storage.local.remove(`risk_${details.tabId}`);
  }
});
