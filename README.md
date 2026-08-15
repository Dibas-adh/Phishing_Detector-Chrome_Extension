# Phishing_Detector-Chrome_Extension
A browser extension that detects phishing attempts in real time using domain heuristics and DOM/form analysis. Built as a cybersecurity coursework project to explore how phishing sites can be identified client-side, without relying solely on third-party blocklists.
Project Description
Phishing Detector is a Manifest V3 Chrome extension that flags suspicious websites as the user navigates to them. It combines two detection layers:
	1.	URL-level typosquat detection — compares the domain of every visited page against a list of commonly-spoofed brands (PayPal, Google, Microsoft, Apple, Amazon, Chase) using Levenshtein edit-distance, catching lookalike domains such as paypa1.com or micorsoft.com.
	2.	Page-level DOM analysis — inspects forms on the current page for red flags, including form submission targets that don’t match the page’s own domain, and password fields served over non-HTTPS connections.
When a page is flagged, the extension badges its toolbar icon in red and displays the specific reason in its popup, giving the user an immediate, actionable warning without needing to inspect the page source themselves.
This project was built to demonstrate practical, client-side phishing detection techniques as part of a cybersecurity curriculum, and to explore the real-world limitations of heuristic-based (non-ML, non-blocklist) detection.
Features
	•	Real-time scanning — triggers automatically on every navigation via the chrome.webNavigation API, no manual scan required
	•	Typosquat detection — Levenshtein distance-based comparison against known brand names
	•	Form hijack detection — flags forms that submit to a different domain than the page they’re on
	•	Insecure password field detection — flags password inputs served over HTTP instead of HTTPS
	•	Visual warnings — toolbar badge + popup summary explaining exactly why a page was flagged
	•	Lightweight — no external API calls or network requests; all detection logic runs locally in the browser
Tech Stack
	•	JavaScript (vanilla, no frameworks)
	•	Chrome Extension API — Manifest V3
	•	chrome.webNavigation for real-time page-load triggers
	•	chrome.storage.local for passing detection results between the background service worker and popup
	•	chrome.action for toolbar badge and popup UI
How It Works
1. Background service worker (background.js)
Listens for chrome.webNavigation.onCommitted, which fires the moment a new page starts loading in any tab. On each navigation, it extracts the hostname and runs it through checkTyposquat(), which computes Levenshtein distance against a hardcoded list of known brands. A distance of 1–2 (but not 0, which would be the real domain) flags the page as a likely typosquat. Results are stored per-tab in chrome.storage.local and reflected as a red badge on the extension icon.
2. Content script (content.js)
Injected into every page on load. It inspects all <form> elements for:
	•	A submission action domain that differs from the current page’s domain (a common phishing tell — a page visually mimics a real site but submits credentials elsewhere)
	•	Password input fields present on a non-HTTPS page
3. Popup UI (popup.html / popup.js)
When the user clicks the extension icon, the popup queries the active tab’s ID, looks up its stored risk result, and displays either a green “no indicators detected” message or a red warning with the specific reason the page was flagged.
Installation (Local / Unpacked)
This extension is not published to the Chrome Web Store. To run it locally:
	1.	Clone this repository
  2.	Open Chrome and go to chrome://extensions
	3.	Enable Developer mode (top-right toggle)
	4.	Click Load unpacked and select the cloned project folder
	5.	The extension icon will appear in your toolbar — click it on any page to see its status
Screenshots
<img width="1391" height="382" alt="Screenshot 2026-08-15 at 12 42 02 AM" src="https://github.com/user-attachments/assets/2f05ff86-a3fd-419f-a7b2-355582d2e753" />
<img width="1430" height="904" alt="Screenshot 2026-08-15 at 12 38 48 AM" src="https://github.com/user-attachments/assets/33c9e995-8593-471d-a48f-f21d1c0092e9" />
Limitations
This is a proof-of-concept, and its detection scope is intentionally narrow. Known limitations:
	•	Only detects typosquats of a small, hardcoded list of six brands — no coverage for any brand not explicitly listed
	•	Catches character-level typos, but not phishing domains that simply add words around a real brand name (e.g., paypal-secure-verify.xyz)
	•	No defense against homograph/Unicode lookalike attacks (e.g., Cyrillic characters that render identically to Latin ones)
	•	No IP-based URL detection, excessive-subdomain detection, or reputation/blocklist API integration
	•	No persistence across browser restarts beyond what chrome.storage.local retains per session
Future Improvements
	•	Integrate a reputation API (e.g., Google Safe Browsing) for broader coverage beyond hardcoded brands
	•	Add homograph/punycode detection for Unicode-based lookalike domains
	•	Expand the local blocklist (rules/blocklist.json) with a maintained list of known phishing patterns
	•	Add machine learning-based classification as a secondary signal alongside heuristics
	•	Persist and surface a history of flagged sites for the user to review


