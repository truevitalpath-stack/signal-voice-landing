/* ==========================================================================
   Signal & Voice — Email Capture -> Google Sheets (Apps Script) -> guide.html
   Paste your deployed Google Apps Script Web App URL below in one place:
   ========================================================================== */

const SHEET_CONFIG = {
  scriptUrl: "https://script.google.com/macros/s/AKfycbxW_LL3a3mS4rcZqN_04Bwl1VlMKkOmbAz5V1PSZquAzXNeOBbnxoKUwR6pHYIpKBoG/exec",
  guidePath: "./guide.html",
  // Max time (ms) to wait for the no-cors request before redirecting to guide.html
  redirectDelayMs: 650,
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "subid"];

function collectParams() {
  const incoming = new URLSearchParams(window.location.search);
  const found = {};
  UTM_KEYS.forEach((key) => {
    const val = incoming.get(key);
    if (val) found[key] = val;
  });
  return found;
}

function buildGuideUrl(unlocked = false) {
  const params = new URLSearchParams(collectParams());
  if (unlocked) params.set("unlocked", "1");
  const qs = params.toString();
  return qs ? `${SHEET_CONFIG.guidePath}?${qs}` : SHEET_CONFIG.guidePath;
}

function wireSkipLinks() {
  const target = buildGuideUrl(false);
  document.querySelectorAll('[data-preserve-params="true"]').forEach((link) => {
    link.href = target;
  });
}

function setStatus(msg, type = "error") {
  const el = document.getElementById("form-status");
  if (!el) return;
  el.textContent = msg;
  el.className = `form-status is-${type}`;
  el.hidden = !msg;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

document.addEventListener("DOMContentLoaded", () => {
  wireSkipLinks();

  const form = document.getElementById("capture-form");
  const nameInput = document.getElementById("lead-name");
  const emailInput = document.getElementById("lead-email");
  const consentInput = document.getElementById("lead-consent");
  const honeypot = document.getElementById("hp-website");
  const submitBtn = document.getElementById("btn-submit-lead");
  const submitLabel = document.getElementById("submit-label");

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("");

    // Honeypot triggered: silently redirect without saving spam
    if (honeypot && honeypot.value.trim() !== "") {
      window.location.href = buildGuideUrl(true);
      return;
    }

    const email = (emailInput?.value || "").trim().toLowerCase();
    const firstName = (nameInput?.value || "").trim();
    const consent = Boolean(consentInput?.checked);

    if (!isValidEmail(email)) {
      setStatus("Please enter a valid email address.", "error");
      emailInput?.focus();
      return;
    }

    if (!consent) {
      setStatus("Please check the consent box to unlock the blueprint.", "error");
      consentInput?.focus();
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = "Unlocking Blueprint…";

    const utm = collectParams();
    const payload = new URLSearchParams({
      email,
      first_name: firstName,
      consent: "yes",
      utm_source: utm.utm_source || "",
      utm_medium: utm.utm_medium || "",
      utm_campaign: utm.utm_campaign || "",
      utm_content: utm.utm_content || "",
      utm_term: utm.utm_term || "",
      subid: utm.subid || "",
      referrer: document.referrer || "",
      landing_page: window.location.href,
    });

    // Analytics hook
    window.dispatchEvent(
      new CustomEvent("capture:submit", { detail: { email_domain: email.split("@")[1], utm } })
    );

    const configured =
      SHEET_CONFIG.scriptUrl &&
      SHEET_CONFIG.scriptUrl.startsWith("https://script.google.com/");

    if (configured) {
      try {
        // URLSearchParams sends application/x-www-form-urlencoded (simple request — avoids CORS preflight on Apps Script)
        await Promise.race([
          fetch(SHEET_CONFIG.scriptUrl, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            body: payload,
          }),
          new Promise((resolve) => setTimeout(resolve, 2500)),
        ]);
        setStatus("Saved! Taking you to your unlocked blueprint…", "ok");
      } catch {
        // Never trap the user on the squeeze page if a network blocker intervenes
        setStatus("Taking you to the blueprint…", "ok");
      }
    } else {
      // Clear preview behavior until the Apps Script Web App URL is pasted
      console.warn(
        "[Signal & Voice] SHEET_CONFIG.scriptUrl is not set yet. Lead was NOT persisted to Google Sheets."
      );
      setStatus("Preview mode (connect your Google Apps Script URL in capture.js to save leads). Opening guide…", "ok");
    }

    setTimeout(() => {
      window.location.href = buildGuideUrl(true);
    }, SHEET_CONFIG.redirectDelayMs);
  });
});
