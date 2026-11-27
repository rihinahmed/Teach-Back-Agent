/**
 * Teach-Back Live Teaching Session Engine
 * Powers the interactive conversational agent Rihin with dynamic emotional avatar,
 * real-time misconception resolution, speech-to-text, and session transition.
 */
(function () {
  const urlParams = new URLSearchParams(window.location.search);
  const topicParam = urlParams.get("topic") || "photosynthesis";
  const persParam = urlParams.get("pers") || "curious";
  const modeParam = urlParams.get("mode") || "bn";

  let meter = 18;
  let turn = 1;
  const maxTurns = 15;
  let isThinking = false;

  // Track resolved misconceptions
  const misconceptions = {
    soil: false,
    night: false,
    stomata: false
  };

  const topicConfig = {
    photosynthesis: {
      title_en: "Photosynthesis · Class 8–9 Science",
      title_bn: "সালোকসংশ্লেষণ · ৮ম–৯ম শ্রেণি বিজ্ঞান",
      intro_en: "Hey! I'm confused about photosynthesis. Doesn't the plant just absorb prepared food from the soil through its roots? And doesn't it happen at night like resting?",
      intro_bn: "আরে! আমি সালোকসংশ্লেষণ নিয়ে ভীষণ বিভ্রান্ত। গাছ কি শিকড় দিয়ে মাটি থেকে সরাসরি তৈরি খাবার খেয়ে ফেলে না? আর এটা কি রাতের বেলা হয়?",
      misc: [
        { id: "soil", en: "\"Plants eat soil as ready food\"", bn: "\"গাছ মাটি খেয়ে সরাসরি বাঁচে\"" },
        { id: "night", en: "\"Photosynthesis happens only at night\"", bn: "\"সালোকসংশ্লেষণ শুধু রাতে হয়\"" },
        { id: "stomata", en: "\"Plants don't absorb CO₂ gas\"", bn: "\"গাছের কার্বন ডাই-অক্সাইড দরকার নেই\"" }
      ],
      hints: [
        { en: "Roots only take water; leaves make glucose using sunlight", bn: "শিকড় শুধু পানি নেয়; পাতা সূর্যের আলো দিয়ে গ্লুকোজ বানায়" },
        { en: "Photosynthesis requires light energy during the day", bn: "সালোকসংশ্লেষণের জন্য দিনের সূর্যের আলো অপরিহার্য" },
        { en: "Leaves have tiny pores (stomata) that take in carbon dioxide", bn: "পাতায় পত্ররন্ধ্র থাকে যা দিয়ে কার্বন ডাই-অক্সাইড ভেতরে ঢোকে" }
      ]
    },
    quadratic: {
      title_en: "Quadratic Equations · Class 9–10 Math",
      title_bn: "দ্বিঘাত সমীকরণ · ৯ম–১০ম শ্রেণি গণিত",
      intro_en: "Wait! For ax² + bx + c = 0, can't I just take the square root of both sides directly? And why does the discriminant (b² - 4ac) matter?",
      intro_bn: "আচ্ছা! ax² + bx + c = 0 সমীকরণে আমি কি সরাসরি দুইপাশে বর্গমূল করে দিতে পারি না? আর নিশ্চায়ক (b² - 4ac) কেন এত গুরুত্বপূর্ণ?",
      misc: [
        { id: "soil", en: "\"Can square-root across addition\"", bn: "\"যোগ থাকা সত্ত্বেও সরাসরি বর্গমূল নেওয়া যায়\"" },
        { id: "night", en: "\"Discriminant only gives one root\"", bn: "\"নিশ্চায়ক শুধু একটি মূল নির্দেশ করে\"" },
        { id: "stomata", en: "\"Negative discriminant means no real roots\"", bn: "\"নিশ্চায়ক ঋণাত্মক হলে বাস্তব মূল থাকে না\"" }
      ],
      hints: [
        { en: "You must complete the square or factor, not blindly square root terms", bn: "পদগুলোকে সরাসরি বর্গমূল করা যায় না, পূর্ণবর্গ বা উৎপাদক করতে হয়" },
        { en: "If b² - 4ac < 0, roots are complex/imaginary, not real numbers", bn: "b² - 4ac < 0 হলে কোনো বাস্তব মূল পাওয়া যায় না" }
      ]
    },
    newton: {
      title_en: "Newton's Laws · Class 9–11 Physics",
      title_bn: "নিউটনের গতিসূত্র · ৯ম–১১শ শ্রেণি পদার্থবিজ্ঞান",
      intro_en: "If Newton's third law says every action has an equal and opposite reaction, shouldn't they cancel each other out so nothing ever moves?",
      intro_bn: "নিউটনের ৩য় সূত্র যদি বলে প্রতিটি ক্রিয়ার সমান ও বিপরীত প্রতিক্রিয়া আছে, তবে তারা পরস্পরকে বাতিল করে দেয় না কেন? তাহলে গাড়ি চলে কীভাবে?",
      misc: [
        { id: "soil", en: "\"Action and reaction act on the same body\"", bn: "\"ক্রিয়া ও প্রতিক্রিয়া একই বস্তুর ওপর কাজ করে\"" },
        { id: "night", en: "\"Forces must cancel out into zero acceleration\"", bn: "\"বলগুলো সবসময় একে অন্যকে নিষ্ক্রিয় করে দেয়\"" },
        { id: "stomata", en: "\"Motion requires continuous forward push\"", bn: "\"গতি বজায় রাখতে সার্বক্ষণিক ধাক্কা প্রয়োজন\"" }
      ],
      hints: [
        { en: "Action and reaction act on TWO DIFFERENT objects, so they don't cancel!", bn: "ক্রিয়া ও প্রতিক্রিয়া দুটি ভিন্ন বস্তুর ওপর কাজ করে, তাই বাতিল হয় না!" },
        { en: "Inertia means an object keeps moving unless net friction or force stops it", bn: "জড়তার কারণে বল ছাড়া গতি চলতে থাকে, ঘর্ষণই তাকে থামায়" }
      ]
    }
  };

  const currentTopicData = topicConfig[topicParam] || topicConfig.photosynthesis;

  // DOM Elements
  let chatBox, chatForm, chatInput, voiceBtn, endSessionBtn, turnCountEl;
  let rihinAvatarSvg, rihinMouth, rihinBrows, rihinEyes, rihinMoodPill, rihinStatusNote;
  let radialMeterPath, meterPercentageText, topicTitleEl;

  function initSession() {
    chatBox = document.getElementById("chatBox");
    chatForm = document.getElementById("chatForm");
    chatInput = document.getElementById("chatInput");
    voiceBtn = document.getElementById("voiceBtn");
    endSessionBtn = document.getElementById("endSessionBtn");
    turnCountEl = document.getElementById("turnCount");

    rihinAvatarSvg = document.getElementById("rihinAvatarSvg");
    rihinMouth = document.getElementById("rihinMouth");
    rihinBrows = document.getElementById("rihinBrows");
    rihinEyes = document.getElementById("rihinEyes");
    rihinMoodPill = document.getElementById("rihinMoodPill");
    rihinStatusNote = document.getElementById("rihinStatusNote");

    radialMeterPath = document.getElementById("radialMeterPath");
    meterPercentageText = document.getElementById("meterPercentageText");
    topicTitleEl = document.getElementById("topicTitle");

    // Set topic header
    const lang = TeachBackI18n.getLang();
    if (topicTitleEl) {
      topicTitleEl.textContent = lang === "en" ? currentTopicData.title_en : currentTopicData.title_bn;
    }

    // Render Misconception List
    renderMisconceptions();

    // Initial greeting bubble from Rihin
    const initialGreeting = lang === "en" ? currentTopicData.intro_en : currentTopicData.intro_bn;
    addBubble("rihin", initialGreeting, false);

    // Setup input listeners
    if (chatForm) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text || isThinking) return;
        chatInput.value = "";
        handleStudentTurn(text);
      });
    }

    // Setup Speech Recognition
    if (voiceBtn) {
      voiceBtn.addEventListener("click", handleVoiceInput);
    }

    // End session button
    if (endSessionBtn) {
      endSessionBtn.addEventListener("click", finishSessionAndRedirect);
    }

    // Setup hint chips
    setupQuickChips();

    // Update Avatar and Meter to initial 18%
    updateMeterUI();
    setAvatarMood("confused");

    // Listen to language changes
    document.addEventListener("teachback:langchange", () => {
      const l = TeachBackI18n.getLang();
      if (topicTitleEl) {
        topicTitleEl.textContent = l === "en" ? currentTopicData.title_en : currentTopicData.title_bn;
      }
      renderMisconceptions();
    });
  }

  function renderMisconceptions() {
    const container = document.getElementById("miscListContainer");
    if (!container) return;
    const lang = TeachBackI18n.getLang();

    container.innerHTML = currentTopicData.misc.map((m) => {
      const resolved = misconceptions[m.id];
      const text = lang === "en" ? m.en : m.bn;
      const statusText = resolved ? TeachBackI18n.t("res") : TeachBackI18n.t("open");

      return `
        <div id="misc-card-${m.id}" class="p-sm rounded-lg border transition-all ${
          resolved
            ? 'bg-success-soft/30 border-light-primary text-light-primary'
            : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface'
        } flex items-center justify-between gap-xs">
          <div class="flex items-center gap-xs">
            <span class="material-symbols-outlined text-[18px] ${resolved ? 'text-light-primary' : 'text-accent'}">
              ${resolved ? 'check_circle' : 'help'}
            </span>
            <span class="font-body text-label-sm">${text}</span>
          </div>
          <span class="px-xs py-0.5 rounded-full font-label text-[11px] font-semibold ${
            resolved
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-accent-soft text-on-accent-soft'
          }">${statusText}</span>
        </div>
      `;
    }).join("");
  }

  function setupQuickChips() {
    const chips = document.querySelectorAll(".quick-chip");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        if (isThinking) return;
        const text = chip.getAttribute("data-text") || chip.textContent.trim();
        handleStudentTurn(text);
      });
    });
  }

  function addBubble(sender, text, animate = true) {
    if (!chatBox) return;
    const isRihin = sender === "rihin";
    const bubble = document.createElement("div");
    bubble.className = `flex flex-col ${isRihin ? "items-start" : "items-end"} ${animate ? "bubble-in" : ""}`;

    const lang = TeachBackI18n.getLang();
    const senderName = isRihin ? TeachBackI18n.t("rihin_name") : (lang === "en" ? "You (Teacher)" : "তুমি (শিক্ষক)");

    bubble.innerHTML = `
      <span class="font-label text-[12px] ${isRihin ? "text-light-primary ml-1" : "text-light-on-surface-variant mr-1"} mb-1">
        ${senderName}
      </span>
      <div class="max-w-[85%] sm:max-w-[78%] px-md py-sm rounded-2xl ${
        isRihin
          ? "bg-light-surface-container-low text-light-on-surface rounded-tl-sm border border-light-outline-variant shadow-sm"
          : "bg-light-primary text-light-on-primary rounded-tr-sm shadow-sm"
      }">
        <p class="font-body text-body-md leading-relaxed">${escapeHtml(text)}</p>
      </div>
    `;

    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function setAvatarMood(mood) {
    if (!rihinMoodPill || !rihinStatusNote) return;
    const lang = TeachBackI18n.getLang();

    if (mood === "confused") {
      rihinMoodPill.textContent = TeachBackI18n.t("mood_confused");
      rihinMoodPill.className = "px-sm py-xs rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm font-semibold";
      rihinStatusNote.textContent = TeachBackI18n.t("status_confused");
      if (rihinMouth) rihinMouth.setAttribute("d", "M28 49 Q36 43 44 49");
      if (rihinBrows) rihinBrows.setAttribute("d", "M24 30 L35 32 M56 30 L45 32");
    } else if (mood === "thinking") {
      rihinMoodPill.textContent = TeachBackI18n.t("mood_thinking");
      rihinMoodPill.className = "px-sm py-xs rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-sm font-semibold";
      rihinStatusNote.textContent = lang === "en" ? "Rihin is reflecting on your explanation..." : "রিহিন তোমার ব্যাখ্যা নিয়ে চিন্তা করছে...";
      if (rihinMouth) rihinMouth.setAttribute("d", "M30 48 L46 48");
      if (rihinBrows) rihinBrows.setAttribute("d", "M24 28 L35 28 M56 31 L45 29");
    } else if (mood === "aha") {
      rihinMoodPill.textContent = TeachBackI18n.t("mood_aha");
      rihinMoodPill.className = "px-sm py-xs rounded-full bg-success-soft text-on-success-soft font-label text-label-sm font-semibold";
      rihinStatusNote.textContent = TeachBackI18n.t("status_aha");
      if (rihinMouth) rihinMouth.setAttribute("d", "M27 45 Q36 55 45 45");
      if (rihinBrows) rihinBrows.setAttribute("d", "M24 27 L35 29 M56 27 L45 29");
    }
  }

  function updateMeterUI() {
    if (radialMeterPath) {
      // Stroke dasharray for 180-degree or 360-degree circle
      // Circumference for r=32 is 201
      const circumference = 201;
      const offset = circumference - (meter / 100) * circumference;
      radialMeterPath.style.strokeDashoffset = offset;

      if (meter >= 75) {
        radialMeterPath.setAttribute("stroke", "#0B6E4F");
      } else if (meter >= 45) {
        radialMeterPath.setAttribute("stroke", "#E07A1F");
      } else {
        radialMeterPath.setAttribute("stroke", "#B95F00");
      }
    }

    if (meterPercentageText) {
      meterPercentageText.textContent = `${meter}%`;
    }

    const linearBar = document.getElementById("linearMeterBar");
    if (linearBar) {
      linearBar.style.width = `${meter}%`;
      linearBar.className = `h-full rounded-full transition-all duration-500 ${
        meter >= 75 ? "bg-light-primary" : meter >= 45 ? "bg-accent" : "bg-warning"
      }`;
    }
  }

  function handleStudentTurn(text) {
    addBubble("student", text);
    turn++;
    if (turnCountEl) turnCountEl.textContent = turn;

    isThinking = true;
    setAvatarMood("thinking");

    const lower = text.toLowerCase();
    const lang = TeachBackI18n.getLang();
    let reply = "";
    let newlyResolved = false;

    // Detect Photosynthesis keywords
    if (topicParam === "photosynthesis") {
      const hasSunlight = lower.includes("sun") || lower.includes("light") || lower.includes("day") || lower.includes("আলো") || lower.includes("সূর্য") || lower.includes("দিন");
      const hasSoilWater = lower.includes("soil") || lower.includes("water") || lower.includes("glucose") || lower.includes("food") || lower.includes("root") || lower.includes("leaf") || lower.includes("মাটি") || lower.includes("পানি") || lower.includes("শিকড়") || lower.includes("খাবার") || lower.includes("পাতা");
      const hasGas = lower.includes("stomata") || lower.includes("co2") || lower.includes("carbon") || lower.includes("oxygen") || lower.includes("gas") || lower.includes("পত্ররন্ধ্র") || lower.includes("অক্সিজেন") || lower.includes("কার্বন");

      if (hasSunlight && !misconceptions.night) {
        misconceptions.night = true;
        meter = Math.min(100, meter + 28);
        newlyResolved = true;
        reply = lang === "en"
          ? "Aha! That makes total sense! Photosynthesis literally means 'making with light'—so it needs daylight and chlorophyll, not the dark of night!"
          : "আহা! এবার পরিষ্কার বুঝতে পেরেছি! সালোকসংশ্লেষণ তো আলোর সাহায্যেই তৈরি—তাই দিনের বেলা সূর্যের আলোতেই এটা সম্ভব, রাতের অন্ধকারে নয়!";
      } else if (hasSoilWater && !misconceptions.soil) {
        misconceptions.soil = true;
        meter = Math.min(100, meter + 28);
        newlyResolved = true;
        reply = lang === "en"
          ? "Whoa! So roots only drink water and inorganic minerals from soil—they don't eat solid food! The green leaves cook glucose with sunlight!"
          : "ওহ! শিকড় শুধু পানি ও খনিজ লবণ শুষে নেয়—মাটি খেয়ে ফেলে না! আসল খাবার গ্লুকোজ তৈরি হয় পাতার ভেতর সূর্যের আলো কাজে লাগিয়ে!";
      } else if (hasGas && !misconceptions.stomata) {
        misconceptions.stomata = true;
        meter = Math.min(100, meter + 28);
        newlyResolved = true;
        reply = lang === "en"
          ? "Incredible! Stomata are like tiny microscopic mouths on the leaf that inhale carbon dioxide and exhale fresh oxygen for us!"
          : "অসাধারণ! পাতার পত্ররন্ধ্র যেন ক্ষুদ্র মুখ, যা দিয়ে গাছ কার্বন ডাই-অক্সাইড টেনে নেয় আর আমাদের জন্য অক্সিজেন উপজাত হিসেবে ছেড়ে দেয়!";
      } else {
        // Vague or repetition
        meter = Math.min(100, meter + 8);
        reply = lang === "en"
          ? "Hmm, I think I'm getting closer, but could you explain more specifically: where does the food actually get manufactured, and how do gases get in?"
          : "হুম, একটু একটু মাথায় ঢুকছে, তবে আরেকটু স্পষ্ট করে বলো তো: খাবারটা আসলে তৈরি হয় কোথায়, আর বাতাস বা গ্যাস কীভাবে পাতার ভেতরে ঢোকে?";
      }
    } else {
      // General topics
      meter = Math.min(100, meter + 26);
      newlyResolved = true;
      reply = lang === "en"
        ? "Got it! That clears up my confusion. Because of that exact mechanism, my earlier assumption was completely backwards!"
        : "বুঝেছি! আমার আগের ধারণাটা একদম উল্টো ছিল। তোমার এই ব্যাখ্যায় বিষয়টা পরিষ্কার হয়ে গেল!";
    }

    // Delay response for natural feel (or instant in low-data mode)
    const delay = TeachBackApp.isLowData() ? 100 : 650;

    setTimeout(() => {
      isThinking = false;
      addBubble("rihin", reply);
      updateMeterUI();
      renderMisconceptions();

      if (newlyResolved) {
        setAvatarMood("aha");
        TeachBackApp.playAhaFanfare();
      } else {
        setAvatarMood("confused");
      }
    }, delay);
  }

  function handleVoiceInput() {
    if (TeachBackApp.isLowData()) return;

    voiceBtn.classList.add("mic-active");
    const lang = TeachBackI18n.getLang();
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = lang === "en" ? "en-US" : "bn-BD";
        recognition.interimResults = false;

        recognition.onresult = (e) => {
          voiceBtn.classList.remove("mic-active");
          const transcript = e.results[0][0].transcript;
          if (chatInput) {
            chatInput.value = transcript;
            chatInput.focus();
          }
        };

        recognition.onerror = () => {
          voiceBtn.classList.remove("mic-active");
        };

        recognition.onend = () => {
          voiceBtn.classList.remove("mic-active");
        };

        recognition.start();
        return;
      } catch (err) {}
    }

    // Fallback simulation when Web Speech is unavailable
    setTimeout(() => {
      voiceBtn.classList.remove("mic-active");
      if (chatInput) {
        chatInput.value = lang === "en"
          ? "Roots absorb water from soil while chlorophyll in leaves traps sunlight to make glucose!"
          : "গাছের শিকড় মাটি থেকে পানি নেয় আর পাতার ক্লোরোফিল সূর্যের আলো দিয়ে গ্লুকোজ তৈরি করে!";
        chatInput.focus();
      }
    }, 700);
  }

  function finishSessionAndRedirect() {
    const resolvedCount = Object.values(misconceptions).filter(Boolean).length;
    const sessionSummary = {
      topic: topicParam,
      pers: persParam,
      score: meter,
      turns: turn,
      resolvedCount,
      totalMisc: 3,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem("teachback_latest_report", JSON.stringify(sessionSummary));

    TeachBackApp.playSuccessChime();

    window.location.href = `teaching_report.html?topic=${encodeURIComponent(topicParam)}&score=${meter}&turns=${turn}&resolved=${resolvedCount}`;
  }

  document.addEventListener("DOMContentLoaded", initSession);
})();
