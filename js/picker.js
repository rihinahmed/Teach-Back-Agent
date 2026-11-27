/**
 * Teach-Back Topic Picker
 */
(function () {
  let selectedTopic = "photosynthesis";
  let selectedPers = "curious";
  let selectedMode = "bn";

  document.addEventListener("DOMContentLoaded", () => {
    const topicCards = document.querySelectorAll(".topic-card");
    const persBtns = document.querySelectorAll(".pers-btn");
    const modeBtns = document.querySelectorAll(".mode-btn");
    const persHint = document.getElementById("persHint");
    const startBtn = document.getElementById("startBtn");
    const launchToast = document.getElementById("launchToast");
    const topicSearch = document.getElementById("topicSearch");
    const filterChips = document.querySelectorAll(".filter-chip");

    // Topic Selection
    topicCards.forEach((card) => {
      card.addEventListener("click", () => {
        selectedTopic = card.dataset.topic;
        topicCards.forEach((c) => {
          const active = c === card;
          c.classList.toggle("border-2", active);
          c.classList.toggle("border-light-primary", active);
          c.classList.toggle("bg-light-surface-container-low", active);
          c.classList.toggle("border", !active);
          c.classList.toggle("border-light-outline-variant", !active);
          c.classList.toggle("bg-light-surface-container-lowest", !active);
        });
      });
    });

    // Personality Selection
    persBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedPers = btn.dataset.pers;
        persBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("border-2", active);
          b.classList.toggle("border-light-primary", active);
          b.classList.toggle("bg-light-surface-container-low", active);
          b.classList.toggle("text-light-primary", active);
          b.classList.toggle("border", !active);
          b.classList.toggle("border-light-outline-variant", !active);
          b.classList.toggle("bg-light-surface-container-lowest", !active);
          b.classList.toggle("text-light-on-surface-variant", !active);
        });

        if (persHint) {
          persHint.textContent = TeachBackI18n.t(`p_${selectedPers}_desc`);
        }
      });
    });

    // Language Mode Selection
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMode = btn.dataset.mode;
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("bg-light-primary", active);
          b.classList.toggle("text-light-on-primary", active);
          b.classList.toggle("bg-light-surface-container-low", !active);
          b.classList.toggle("text-light-on-surface", !active);
        });
      });
    });

    // Topic Search Filtering
    if (topicSearch) {
      topicSearch.addEventListener("input", () => {
        const query = topicSearch.value.trim().toLowerCase();
        topicCards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(query) ? "flex" : "none";
        });
      });
    }

    // Filter Chips
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.dataset.filter;
        filterChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle("bg-light-primary", active);
          c.classList.toggle("text-light-on-primary", active);
          c.classList.toggle("bg-light-surface-container-lowest", !active);
          c.classList.toggle("text-light-on-surface-variant", !active);
        });

        topicCards.forEach((card) => {
          if (filter === "all" || card.dataset.category === filter) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });

    // Start Session & Redirect
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        if (launchToast) {
          launchToast.classList.remove("hidden");
          launchToast.textContent = TeachBackI18n.getLang() === "en"
            ? `Launching session: ${selectedTopic} with ${selectedPers} Rihin...`
            : `সেশন শুরু হচ্ছে: ${selectedTopic} · ${selectedPers} রিহিন...`;
        }

        TeachBackApp.playSuccessChime();

        setTimeout(() => {
          window.location.href = `teaching_session.html?topic=${encodeURIComponent(selectedTopic)}&pers=${encodeURIComponent(selectedPers)}&mode=${encodeURIComponent(selectedMode)}`;
        }, 450);
      });
    }

    // Language change updates
    document.addEventListener("teachback:langchange", () => {
      if (persHint) {
        persHint.textContent = TeachBackI18n.t(`p_${selectedPers}_desc`);
      }
    });
  });
})();
