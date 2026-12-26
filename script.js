/* ==========================================================================
   Signal & Voice — Affiliate Config, Demo Console, Tabs & Plan Picker
   Replace AFFILIATE_URL with your PartnerStack referral link in one place.
   ========================================================================== */

const CONFIG = {
  affiliateUrl: "https://try.elevenlabs.io/e8m5pcsimxv9",
  appendUtmParams: true,
};

// Apply affiliate link to every [data-affiliate-cta] element + optional click hook
function wireAffiliateLinks() {
  const incoming = new URLSearchParams(window.location.search);
  const links = document.querySelectorAll("[data-affiliate-cta]");

  links.forEach((link) => {
    try {
      const target = new URL(CONFIG.affiliateUrl);
      if (CONFIG.appendUtmParams) {
        ["utm_source", "utm_medium", "utm_campaign", "subid"].forEach((key) => {
          const val = incoming.get(key);
          if (val && !target.searchParams.has(key)) {
            target.searchParams.set(key, val);
          }
        });
      }
      link.href = target.toString();
    } catch {
      link.href = CONFIG.affiliateUrl;
    }

    link.addEventListener("click", () => {
      const placement = link.getAttribute("data-affiliate-cta") || "unknown";
      // Hook into your own analytics / SaaS event pipeline here:
      window.dispatchEvent(
        new CustomEvent("affiliate:click", { detail: { placement, url: link.href } })
      );
      if (typeof window.gtag === "function") {
        window.gtag("event", "affiliate_click", { placement });
      }
    });
  });
}

// Scenario data for the Hero Direction Console
const SCENARIOS = {
  agent: {
    spec: "v4 Turbo · Low latency (~150–200 ms)",
    parts: [
      { tag: "[warm, conversational] " },
      { text: "Hey Maya, I spotted your rescheduling request—want me to move Thursday's call to Friday at 2 PM? " },
      { tag: "[brief pause] " },
      { text: "Done. I'll send the updated invite right now." },
    ],
    spoken:
      "Hey Maya, I spotted your rescheduling request. Want me to move Thursday's call to Friday at 2 PM? Done. I'll send the updated invite right now.",
  },
  launch: {
    spec: "Eleven v4 · High expressiveness",
    parts: [
      { tag: "[measured, confident] " },
      { text: "Every AI product writes fast now. " },
      { tag: "[lower tone] " },
      { text: "Almost none of them sound like someone you'd trust on the phone. " },
      { tag: "[bright lift] " },
      { text: "Give yours a voice that holds the room." },
    ],
    spoken:
      "Every AI product writes fast now. Almost none of them sound like someone you'd trust on the phone. Give yours a voice that holds the room.",
  },
  dub: {
    spec: "Dubbing v2 · 90+ languages",
    parts: [
      { tag: "[English → Spanish · preserves pacing] " },
      { text: "Same founder voice. Same comedic timing. Translated directly into new markets without booking another studio session." },
    ],
    spoken:
      "Same founder voice. Same comedic timing. Translated directly into new markets without booking another studio session.",
  },
};

// Use-case tab content
const USE_CASES = {
  builders: {
    tag: "ElevenAPI & ElevenAgents",
    title: "Ship conversational agents that don’t talk over callers",
    desc: "Combine Eleven v4 Turbo (~100 ms vendor median inference, ~193 ms in Coval’s independent first-audio test) with Scribe v2 Realtime to turn LLM output into responsive dialogue.",
    bullets: [
      "<strong>Consistent brand voice:</strong> Professional Voice Clones work across both v4 and v4 Turbo.",
      "<strong>Predictable agent pricing:</strong> Self-serve voice agents average about $0.08/minute across tiers.",
      "<strong>Cleaner audio routes:</strong> Pro unlocks 44.1 kHz PCM output over the API.",
    ],
    cta: "Explore API & Agents Free →",
    artifact: `// Real-time voice agent pipeline
Caller Speech
  → Scribe v2 Realtime (~150 ms)
  → Your LLM (intent + tool calls)
  → Eleven v4 Turbo (~150–200 ms)
  → Expressive reply (90+ langs)

Sizing tip: Pick your tier by peak
concurrent calls, not just minutes.`,
  },
  creators: {
    tag: "ElevenCreative & Studio",
    title: "Record once. Ship narration in 90+ languages.",
    desc: "Turn scripts, newsletters, and product walkthroughs into natural voiceovers, podcasts, and localized videos—without re-recording whenever a sentence changes.",
    bullets: [
      "<strong>Instant Clone:</strong> Works from as little as 10 seconds of audio; 1–2 minutes gives a better clone. Starter ($6/mo) and up.",
      "<strong>Dubbing v2:</strong> Carries original speaker tone and pacing into translated tracks.",
      "<strong>Commercial rights:</strong> Unlocked on Starter and higher (not on Free).",
    ],
    cta: "Try Creator Tools Free →",
    artifact: `# Content localization loop
1. Draft script + inline cues
   e.g. [calm] [excited] [laughs]
2. Generate with Eleven v4
3. Edit pronunciation via IPA
4. Dub across target markets
5. Export for YouTube, ads, or LMS`,
  },
  teams: {
    tag: "Support, Sales & Ops",
    title: "Turn after-hours silence into answered conversations",
    desc: "Deploy consistent voice workflows for appointment reminders, inbound triage, and product onboarding while keeping one unmistakable brand voice across every channel.",
    bullets: [
      "<strong>Shared workspaces:</strong> Scale (3 seats) and Business (10 seats) built for team collaboration.",
      "<strong>Multiple voice clones:</strong> 3 Professional Voice Clones on Scale, 10 on Business.",
      "<strong>Fast payback:</strong> Validate call flows on a low self-serve tier before committing to Enterprise.",
    ],
    cta: "Test for Your Team Free →",
    artifact: `// Peak-hour capacity checklist
[x] Confirm max simultaneous calls
[x] Test real caller accents & noise
[x] Double-check dates/IDs before commit
[x] Verify consent for any cloned voice
[x] Start low, scale on proven ROI`,
  },
};

// Plan picker data (late-2026 published self-serve tiers)
const PLANS = {
  free: {
    name: "Free",
    badge: "Sandbox Tier",
    monthly: "$0",
    annual: "$0",
    best: "Ideal for running a quick blind listening test with your own script before spending a dollar.",
    features: [
      "10,000 credits/month (~10 minutes of speech)",
      "Access to test Eleven v4 voice quality",
      "No credit card required to get started",
    ],
    watchout:
      "Watch-out: The Free plan includes no commercial license. Do not publish monetized ads, client work, or YouTube videos from Free output.",
    row: null,
  },
  starter: {
    name: "Starter",
    badge: "Best First Upgrade",
    monthly: "$6",
    annual: "$5",
    best: "Ideal for solo builders and creators publishing their first monetized videos, demos, or voiceovers.",
    features: [
      "30,000 credits/month + Commercial License",
      "Instant Voice Cloning & Dubbing Studio access",
      "20 Studio projects and 10 custom voice slots",
    ],
    watchout:
      "Watch-out: Includes Instant Voice Cloning only. If you need a studio-grade Professional Voice Clone, jump to Creator.",
    row: "starter",
  },
  creator: {
    name: "Creator",
    badge: "Creator Sweet Spot",
    monthly: "$22",
    annual: "$18.33",
    best: "Built for active content creators, educators, and founders prototyping a voice-driven product.",
    features: [
      "121,000 credits/month with 192 kbps audio",
      "1 Professional Voice Clone compatible with v4",
      "30 custom voice slots & more concurrent requests",
    ],
    watchout:
      "Watch-out: Voice agents run around $0.08/min here too—check concurrent call limits before launching a busy phone line.",
    row: "creator",
  },
  pro: {
    name: "Pro",
    badge: "Builder & API Pick",
    monthly: "$99",
    annual: "$82.50",
    best: "Best fit for AI SaaS apps, production voice agents, and developers who need studio-grade API audio.",
    features: [
      "600,000 credits/month + 160 voice slots",
      "44.1 kHz PCM output through the API",
      "Higher concurrency for live agent workloads",
    ],
    watchout:
      "Watch-out: Independent STT benchmarks show mid-pack error rates on noisy audio—test critical fields like dates and numbers before automating bookings.",
    row: "pro",
  },
  scale: {
    name: "Scale",
    badge: "Growing Team Tier",
    monthly: "$299",
    annual: "$249.17",
    best: "Designed for agencies, media teams, and scaling SaaS startups running steady multi-seat voice operations.",
    features: [
      "1,800,000 credits/month across 3 workspace seats",
      "3 Professional Voice Clones & team collaboration",
      "Strong capacity for high-volume localization or calls",
    ],
    watchout:
      "Watch-out: If you require SSO, HIPAA agreements, or custom SLAs, confirm Enterprise requirements directly with ElevenLabs.",
    row: "scale",
  },
};

// DOM references
let activeScenario = "agent";
let isAnimating = false;
let animFrameId = null;
let phase = 0;
let activeGoal = "starter";
let activeBilling = "monthly";

function renderScript(key) {
  const el = document.getElementById("script-text");
  const spec = document.getElementById("waveform-spec");
  const data = SCENARIOS[key];
  if (!el || !spec || !data) return;

  el.innerHTML = "";
  data.parts.forEach((part) => {
    const span = document.createElement("span");
    if (part.tag) {
      span.className = "script-tag";
      span.textContent = part.tag;
    } else {
      span.textContent = part.text;
    }
    el.appendChild(span);
  });
  spec.textContent = data.spec;
}

function drawWaveform(active) {
  const canvas = document.getElementById("waveform-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (rect.width > 0) {
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(76 * dpr);
  }
  ctx.save();
  ctx.scale(dpr, dpr);

  const width = rect.width || 480;
  const height = 76;
  const midY = height / 2;
  ctx.clearRect(0, 0, width, height);

  const barCount = Math.max(28, Math.floor(width / 10));
  const gap = width / barCount;

  for (let i = 0; i < barCount; i++) {
    const x = i * gap + gap * 0.5;
    const norm = i / barCount;
    const envelope = Math.sin(norm * Math.PI);
    const wave = active
      ? 0.25 + 0.75 * Math.abs(Math.sin(phase * 1.9 + i * 0.42) * Math.cos(phase * 0.9 - i * 0.17))
      : 0.18 + 0.28 * Math.abs(Math.sin(i * 0.55));
    const barH = Math.max(4, envelope * wave * (height * 0.78));

    ctx.fillStyle = active && norm > 0.2 && norm < 0.8 ? "#e05a33" : "rgba(243, 239, 233, 0.52)";
    ctx.beginPath();
    ctx.roundRect(x - 2, midY - barH / 2, 4, barH, 2);
    ctx.fill();
  }
  ctx.restore();
}

function tickWave() {
  if (!isAnimating) return;
  phase += 0.085;
  drawWaveform(true);
  animFrameId = requestAnimationFrame(tickWave);
}

function stopDemo() {
  isAnimating = false;
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const btn = document.getElementById("btn-play-demo");
  const icon = document.getElementById("play-icon");
  const label = document.getElementById("play-label");
  if (btn) btn.setAttribute("aria-pressed", "false");
  if (icon) icon.textContent = "▶";
  if (label) label.textContent = "Simulate Reading";
  drawWaveform(false);
}

function startDemo() {
  stopDemo();
  isAnimating = true;
  const btn = document.getElementById("btn-play-demo");
  const icon = document.getElementById("play-icon");
  const label = document.getElementById("play-label");
  if (btn) btn.setAttribute("aria-pressed", "true");
  if (icon) icon.textContent = "■";
  if (label) label.textContent = "Stop Preview";

  tickWave();

  // Honest browser speech synthesis preview (labeled clearly in UI)
  if ("speechSynthesis" in window) {
    const utter = new SpeechSynthesisUtterance(SCENARIOS[activeScenario].spoken);
    utter.rate = 1.02;
    utter.onend = stopDemo;
    utter.onerror = () => setTimeout(stopDemo, 2600);
    window.speechSynthesis.speak(utter);
  } else {
    setTimeout(stopDemo, 4000);
  }
}

function renderUseCase(key) {
  const data = USE_CASES[key];
  if (!data) return;
  document.getElementById("uc-tag").textContent = data.tag;
  document.getElementById("uc-title").textContent = data.title;
  document.getElementById("uc-desc").textContent = data.desc;
  document.getElementById("uc-bullets").innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("cta-usecase").textContent = data.cta;
  document.getElementById("uc-artifact").textContent = data.artifact;
}

function renderPlan() {
  const data = PLANS[activeGoal];
  if (!data) return;
  document.getElementById("plan-badge").textContent = data.badge;
  document.getElementById("plan-name").textContent = data.name;
  document.getElementById("plan-price").textContent =
    activeBilling === "annual" ? data.annual : data.monthly;
  document.getElementById("plan-cadence").textContent =
    data.monthly === "$0"
      ? "/month"
      : activeBilling === "annual"
        ? "/mo billed yearly"
        : "/month";
  document.getElementById("plan-best").textContent = data.best;
  document.getElementById("plan-features").innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("plan-watchout").textContent = data.watchout;

  document.querySelectorAll("#plan-matrix-body tr").forEach((row) => {
    row.classList.toggle("is-highlighted", row.dataset.row === data.row);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireAffiliateLinks();
  renderScript(activeScenario);
  drawWaveform(false);
  renderUseCase("builders");
  renderPlan();

  // Scenario tabs
  document.querySelectorAll(".scenario-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeScenario = tab.dataset.scenario;
      document.querySelectorAll(".scenario-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      stopDemo();
      renderScript(activeScenario);
    });
  });

  // Play / stop demo
  document.getElementById("btn-play-demo")?.addEventListener("click", () => {
    if (isAnimating) stopDemo();
    else startDemo();
  });

  // Use case tabs
  document.querySelectorAll(".usecase-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".usecase-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderUseCase(tab.dataset.usecase);
    });
  });

  // Plan picker goals
  document.querySelectorAll(".goal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGoal = btn.dataset.goal;
      document.querySelectorAll(".goal-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan();
    });
  });

  // Billing toggle
  document.querySelectorAll(".billing-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBilling = btn.dataset.billing;
      document.querySelectorAll(".billing-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan();
    });
  });

  // Reveal unlocked banner after email capture redirect
  const params = new URLSearchParams(window.location.search);
  const banner = document.getElementById("unlocked-banner");
  if (banner && params.get("unlocked") === "1") {
    banner.hidden = false;
  }

  // Blueprint copy-to-clipboard buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.innerText.trim());
        btn.textContent = "Copied!";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("is-copied");
        }, 1800);
      } catch {
        btn.textContent = "Select & Copy";
      }
    });
  });

  window.addEventListener("resize", () => drawWaveform(isAnimating));
});
