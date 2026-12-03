// Background service worker: adds a single right-click context menu item for selected phone numbers
// and tel: links, opening the InternationalCall.co browser dialer with the exact digits prefilled.
const BASE = "https://internationalcall.co";
const UTM = "utm_source=browser-extension&utm_medium=context-menu&utm_campaign=click-to-call";

function normalizeDigits(raw) {
  if (!raw) return "";
  const cleaned = String(raw).replace(/^tel:/i, "").trim();
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 16) return "";
  // Strip international exit prefix 00 if present
  return digits.replace(/^00/, "");
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "ic-call-selection",
      title: "Call \"%s\" with InternationalCall.co",
      contexts: ["selection"],
    });
    chrome.contextMenus.create({
      id: "ic-call-link",
      title: "Call this number with InternationalCall.co",
      contexts: ["link"],
      targetUrlPatterns: ["tel:*"],
    });
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  const source = info.menuItemId === "ic-call-link" ? info.linkUrl : info.selectionText;
  const digits = normalizeDigits(source);
  const url = digits
    ? `${BASE}/?n=${encodeURIComponent(digits)}&${UTM}#call`
    : `${BASE}/?${UTM}`;
  chrome.tabs.create({ url });
});
