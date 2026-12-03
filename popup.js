const BASE = "https://internationalcall.co";
const UTM = "utm_source=browser-extension&utm_medium=popup&utm_campaign=lookup";

const dialForm = document.getElementById("dial-form");
const numberInput = document.getElementById("number-input");
const searchForm = document.getElementById("search-form");
const orgInput = document.getElementById("org-input");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

dialForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const digits = (numberInput.value || "").replace(/\D/g, "").replace(/^00/, "");
  const url = digits
    ? `${BASE}/?n=${encodeURIComponent(digits)}&${UTM}#call`
    : `${BASE}/?${UTM}`;
  chrome.tabs.create({ url });
});

searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = (orgInput.value || "").trim();
  if (!q) return;
  statusEl.textContent = "Searching verified overseas numbers...";
  resultsEl.innerHTML = "";
  try {
    const res = await fetch(`${BASE}/api/v1/lookup?organisation=${encodeURIComponent(q)}`);
    const data = await res.json();
    const lines = Array.isArray(data.lines) ? data.lines.slice(0, 5) : [];
    if (!lines.length) {
      statusEl.textContent = "No exact match found. Try a shorter name or open the full directory.";
      return;
    }
    statusEl.textContent = `Showing ${lines.length} verified line${lines.length === 1 ? "" : "s"}:`;
    for (const item of lines) {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("div");
      title.className = "card-title";
      title.textContent = `${item.organisation} (${item.country})`;

      const sub = document.createElement("div");
      sub.className = "card-sub";
      sub.textContent = item.line;

      const foot = document.createElement("div");
      foot.className = "card-foot";

      const num = document.createElement("span");
      num.className = "num";
      num.textContent = item.number;

      const link = document.createElement("a");
      link.className = "call-link";
      link.href = `${BASE}/?n=${encodeURIComponent((item.e164 || "").replace(/\D/g, ""))}&${UTM}#call`;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Call in browser ->";

      foot.appendChild(num);
      foot.appendChild(link);
      card.appendChild(title);
      card.appendChild(sub);
      card.appendChild(foot);
      resultsEl.appendChild(card);
    }
  } catch {
    statusEl.textContent = "Could not reach InternationalCall.co right now.";
  }
});
