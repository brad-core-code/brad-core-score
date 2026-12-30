/* INVAXIOM — Tess Ecosystem Guide (Curated Deterministic Architecture Guide + en-AU Browser Voice) */
(function () {
  const panel = document.getElementById('tess-panel');
  const launcher = document.getElementById('tess-launcher');
  const headerBtn = document.getElementById('header-tess-btn');
  const closeBtn = document.getElementById('tess-close-btn');
  const statusLine = document.getElementById('tess-status-line');
  const launcherScene = document.getElementById('tess-launcher-scene');
  const messageEl = document.getElementById('tess-message');
  const promptsEl = document.getElementById('tess-prompts');
  const formEl = document.getElementById('tess-form');
  const inputEl = document.getElementById('tess-input');
  const speakBtn = document.getElementById('tess-speak-btn');
  const micBtn = document.getElementById('tess-mic-btn');
  const tourBtn = document.getElementById('tess-tour-btn');

  if (!panel || !launcher || !messageEl) return;

  const SCENE_META = {
    'scene-arrival': {
      short: '01 · Arrival',
      status: 'SCENE 01 // ARRIVAL',
      next: 'scene-os',
      intro: 'Welcome to INVAXIOM. I’m Tess—your guide through this human–AI operating environment. Every signal finds a harbor, and every danger meets a shield.'
    },
    'scene-os': {
      short: '02 · INVAXIOM OS',
      status: 'SCENE 02 // INVAXIOM OS',
      next: 'scene-guardian',
      intro: 'You’re inspecting INVAXIOM OS—the foundation of the ecosystem. It is an implemented native ISO C11 microkernel designed around deterministic bounded execution and Three-World Isolation.'
    },
    'scene-guardian': {
      short: '03 · AI Firewall',
      status: 'SCENE 03 // AI FIREWALL',
      next: 'scene-ecosystem',
      intro: 'This is INVAXIOM Guardian—our defensive protection layer inside the broader ecosystem. It starts fail-closed so untrusted AI outputs cannot act or export sensitive data without authorization.'
    },
    'scene-ecosystem': {
      short: '04 · Ecosystem',
      status: 'SCENE 04 // PENTA-CORE ECOSYSTEM',
      next: 'scene-thesis',
      intro: 'Here intelligence and authority are architecturally separated: Intelligence proposes. Architecture authorizes. The Constitution governs. Select any core to inspect its boundary.'
    },
    'scene-thesis': {
      short: '05 · The Thesis',
      status: 'SCENE 05 // THE CATEGORY CREATOR THESIS',
      next: 'scene-access',
      intro: 'This is The Category Creator Thesis: INVAXIOM is pioneering the Human–AI Operating System—separating Intelligence, Authority, Enforcement, and Verification into one unified governed architecture.'
    },
    'scene-access': {
      short: '06 · Access',
      status: 'SCENE 06 // COMMERCIAL ACCESS',
      next: 'scene-arrival',
      intro: 'Here you can evaluate real current pathways: offline verification pilots, the Guardian v1.4.2 Engineering Team Private Beta, Windows Early Access editions, or direct founder diligence.'
    }
  };

  const GUIDE_ENTRIES = [
    {
      keys: ['thesis', 'category', 'new computing', 'discipline', 'different', 'why', 'emmy', 'promise', 'harbor', 'shield'],
      answer: 'The Category Creator Thesis declares that INVAXIOM is pioneering a new category of computing: the Human–AI Operating System. Unlike conventional OSes, bolted-on AI assistants, or reactive security apps, INVAXIOM unites human interaction, artificial intelligence, constitutional governance, deterministic execution, and intelligent protection under one doctrine: Intelligence proposes. Architecture authorizes. The Constitution governs. Every signal finds a harbor. Every danger meets a shield.'
    },
    {
      keys: ['invaxiom os', 'operating system', 'microkernel', 'c11', 'three-world', 'worm', 'clamp', '1600'],
      answer: 'INVAXIOM OS is the foundation of the ecosystem: an implemented native ISO C11 microkernel with a Penta-Core engine, 1,600 Hz monotonic clamp architecture, Three-World Isolation, tamper-evident WORM ledger custody, and offline sovereignty. Recorded software evidence remains distinct from physical hardware validation.'
    },
    {
      keys: ['penta', 'five core', 'd-core', 'm-core', 'g-core', 'p-core', 'sheriff', 'aegis', 'constitution', 'propose', 'authorize'],
      answer: 'Our governing doctrine is: Intelligence proposes. Architecture authorizes. The Constitution governs. The Penta-Core separates roles across D-Core (deterministic authority), M-Core (cryptography and WORM ledger custody via Myrna), G-Core (Emmy Axiom watchdog and Chaos Engine), P-Core (bounded advisory intelligence), and Sheriff OS / Aegis (supervisory veto and Register 0x44 interlocks).'
    },
    {
      keys: ['amy', 'infinity', 'murphy', 'blade', 'continuity', 'faraday'],
      answer: 'Amy Infinity is a separate out-of-band continuity and containment blade (modeled as the Amy Infinity Faraday Enclave) outside the primary five-core trust boundary—not a sixth core inside BRAD-CORE. Murphy serves as the adversarial Reverse Chaos Engine under Amy’s authority, Sheriff OS handles Amy and warrant packets, and M-Core retains evidence custody.'
    },
    {
      keys: ['guardian', 'firewall', 'protect', 'windows', 'redaction', 'export', 'mcp'],
      answer: 'INVAXIOM Guardian is the AI firewall and local enforcement component inside the larger INVAXIOM ecosystem. The Windows 10/11 x64 private preview demonstrates local text review, redaction, and a blocked synthetic export on configured workflows. Binaries are currently unsigned, Android is excluded, and Guardian is not a system-wide antivirus.'
    },
    {
      keys: ['pilot', 'price', 'commercial', 'buy', 'store', 'beta', 'access', 'license', 'contact', 'founder', 'founding', 'paypal', '2500'],
      answer: 'The flagship INVAXIOM Founding Beta License is $2,500 for 90 days (up to 15 seats on Windows 10/11 x64), uniting INVAXIOM OS v3.6.5-Commercial, Guardian v1.4.2-Commercial, an offline Ed25519 license token, and 45-minute founder onboarding. We also offer the Guardian v1.4.2 Engineering Team Pilot ($1,500 for 15 seats / 30 days) and Guardian Early Access editions (Home Shield Free, Founders Pro $29, Commercial $499) via PayPal Business at /beta/.'
    },
    {
      keys: ['tess', 'who are you', 'voice', 'guide', 'merlin'],
      answer: 'I’m Tess—the operating-system embodiment with my own D-Core and evolving P-Core, serving as your guide across the INVAXIOM environment. Here on the website, I run as a deterministic curated guide using your browser’s local Australian English voice when installed—no live AI backend is connected and no audio is stored.'
    },
    {
      keys: ['evidence', 'verified', 'test', 'hardware', 'validation', 'certified', 'lab'],
      answer: 'We separate four evidence tiers: Implemented, Tested, Independently Verified, and Physically Validated. Recorded software artifacts include eight passing v8.0 native suites and historical digital twin trials, while physical hardware validation remains a separate program and no third-party certification is claimed. You can test the browser safety gate directly in the Verification Lab.'
    }
  ];

  let currentSceneId = 'scene-arrival';
  let lastMessage = messageEl.textContent.trim();
  let recognition = null;
  let cachedAuVoice = null;
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;

  function pickAustralianVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    if (!voices || !voices.length) return null;

    const auVoices = voices.filter((v) => /^en[-_]AU$/i.test(v.lang));
    if (auVoices.length) {
      const preferredFemale = auVoices.find((v) =>
        /(catherine|karen|natasha|hayley|nicole|female|samantha|google australian)/i.test(v.name)
      );
      cachedAuVoice = preferredFemale || auVoices[0];
      return cachedAuVoice;
    }

    const fallbackEn = voices.find((v) => /^en/i.test(v.lang));
    cachedAuVoice = fallbackEn || null;
    return cachedAuVoice;
  }

  if (synth) {
    pickAustralianVoice();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', pickAustralianVoice);
    }
  }

  function setStatus(suffix) {
    const meta = SCENE_META[currentSceneId] || SCENE_META['scene-arrival'];
    if (statusLine) statusLine.textContent = meta.status + ' · ' + suffix;
  }

  function togglePanel(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', isOpen);
    launcher.setAttribute('aria-expanded', String(isOpen));
    if (headerBtn) headerBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && inputEl) {
      window.setTimeout(() => inputEl.focus(), 60);
    }
  }

  function speakText(text) {
    if (!synth) {
      setStatus('TEXT MODE · SPEECH UNAVAILABLE');
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = cachedAuVoice || pickAustralianVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = 'en-AU';
    utterance.rate = 0.98;
    utterance.pitch = 1.04;

    utterance.onstart = () => {
      if (speakBtn) speakBtn.setAttribute('aria-pressed', 'true');
      setStatus('SPEAKING (EN-AU)');
    };
    utterance.onend = () => {
      if (speakBtn) speakBtn.setAttribute('aria-pressed', 'false');
      setStatus('READY');
    };
    utterance.onerror = () => {
      if (speakBtn) speakBtn.setAttribute('aria-pressed', 'false');
      setStatus('READY · TEXT MODE');
    };
    synth.speak(utterance);
  }

  function findAnswer(query) {
    const q = query.toLowerCase();
    const match = GUIDE_ENTRIES.find((entry) => entry.keys.some((k) => q.includes(k)));
    if (match) return match.answer;
    return 'I can guide you through INVAXIOM OS, Guardian AI Firewall, the Penta-Core and Amy Infinity boundaries, the Human–AI Operating System category, evidence tiers, or current commercial pilots. Select a topic chip or ask about one of those areas.';
  }

  function respond(query, shouldSpeak) {
    const trimmed = query.trim();
    if (!trimmed) return;
    lastMessage = findAnswer(trimmed);
    messageEl.textContent = lastMessage;
    setStatus('BRIEFING READY');
    if (shouldSpeak) speakText(lastMessage);
  }

  // Controls
  launcher.addEventListener('click', () => togglePanel());
  if (headerBtn) headerBtn.addEventListener('click', () => togglePanel());
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (synth) synth.cancel();
      togglePanel(false);
    });
  }

  if (promptsEl) {
    promptsEl.querySelectorAll('[data-tess-q]').forEach((chip) => {
      chip.addEventListener('click', () => {
        respond(chip.dataset.tessQ || chip.textContent, false);
      });
    });
  }

  if (formEl && inputEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      respond(inputEl.value, false);
      inputEl.value = '';
    });
  }

  if (speakBtn) {
    speakBtn.addEventListener('click', () => {
      if (synth && synth.speaking) {
        synth.cancel();
        speakBtn.setAttribute('aria-pressed', 'false');
        setStatus('READY');
        return;
      }
      speakText(lastMessage);
    });
  }

  if (micBtn) {
    micBtn.addEventListener('click', () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        lastMessage = 'Voice input is not supported in this browser. Type your question or choose a topic chip above.';
        messageEl.textContent = lastMessage;
        setStatus('VOICE INPUT UNAVAILABLE');
        return;
      }
      if (recognition) {
        recognition.stop();
        recognition = null;
        micBtn.setAttribute('aria-pressed', 'false');
        setStatus('READY');
        return;
      }
      recognition = new SR();
      recognition.lang = 'en-AU';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        micBtn.setAttribute('aria-pressed', 'true');
        setStatus('LISTENING (EN-AU)');
      };
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (inputEl) inputEl.value = transcript;
        respond(transcript, true);
        if (inputEl) inputEl.value = '';
      };
      recognition.onerror = (event) => {
        lastMessage = 'I could not capture audio (' + event.error + '). You can type your question or select a topic chip instead.';
        messageEl.textContent = lastMessage;
        setStatus('VOICE INPUT ISSUE');
      };
      recognition.onend = () => {
        micBtn.setAttribute('aria-pressed', 'false');
        recognition = null;
      };
      recognition.start();
    });
  }

  if (tourBtn) {
    tourBtn.addEventListener('click', () => {
      const meta = SCENE_META[currentSceneId] || SCENE_META['scene-arrival'];
      const nextTarget = document.getElementById(meta.next);
      if (nextTarget) {
        nextTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nextMeta = SCENE_META[meta.next];
        if (nextMeta) {
          lastMessage = nextMeta.intro;
          messageEl.textContent = lastMessage;
        }
      }
    });
  }

  // Listen for active scene changes from invaxiom-scene.js
  window.addEventListener('invaxiom:scene-change', (e) => {
    const sceneId = e.detail && e.detail.sceneId;
    if (!sceneId || !SCENE_META[sceneId] || sceneId === currentSceneId) return;
    currentSceneId = sceneId;
    const meta = SCENE_META[sceneId];
    if (launcherScene) launcherScene.textContent = meta.short;
    setStatus('READY');
    if (panel.classList.contains('is-open')) {
      lastMessage = meta.intro;
      messageEl.textContent = lastMessage;
    }
  });
})();
