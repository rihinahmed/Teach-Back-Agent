/**
 * Teach-Back Landing Page Script
 */
(function () {
  let demoSolved = false;

  const heroDemoBtn = document.getElementById("heroDemoBtn");
  const heroMeterBar = document.getElementById("heroMeterBar");
  const heroMeterBadge = document.getElementById("heroMeterBadge");
  const heroMeterText = document.getElementById("heroMeterText");
  const heroRihinState = document.getElementById("heroRihinState");
  const heroRihinQuote = document.getElementById("heroRihinQuote");
  const heroRihinMouth = document.getElementById("heroRihinMouth");
  const heroRihinBrows = document.getElementById("heroRihinBrows");

  function updateHeroDemoUI() {
    const lang = TeachBackI18n.getLang();
    const isEn = lang === "en";

    if (demoSolved) {
      if (heroMeterBar) {
        heroMeterBar.style.width = "82%";
        heroMeterBar.classList.remove("bg-accent");
        heroMeterBar.classList.add("bg-light-primary");
      }
      if (heroMeterBadge) {
        heroMeterBadge.textContent = "82%";
        heroMeterBadge.className = "px-md py-xs rounded-full bg-success-soft text-on-success-soft font-label text-label-sm tabular-nums";
      }
      if (heroMeterText) heroMeterText.textContent = "82%";

      if (heroRihinState) {
        heroRihinState.textContent = TeachBackI18n.t("rihin_aha");
        heroRihinState.className = "font-label text-label-sm text-light-primary font-semibold";
      }
      if (heroRihinQuote) {
        heroRihinQuote.textContent = TeachBackI18n.t("rihin_quote_2");
      }
      if (heroRihinMouth) heroRihinMouth.setAttribute("d", "M27 45 Q36 55 45 45");
      if (heroRihinBrows) heroRihinBrows.setAttribute("d", "M24 28 L35 30 M56 28 L45 30");

      if (heroDemoBtn) {
        const span = heroDemoBtn.querySelector("span[data-i18n]");
        if (span) span.textContent = TeachBackI18n.t("hero_demo_reset");
      }

      TeachBackApp.playAhaFanfare();
    } else {
      if (heroMeterBar) {
        heroMeterBar.style.width = "22%";
        heroMeterBar.classList.remove("bg-light-primary");
        heroMeterBar.classList.add("bg-accent");
      }
      if (heroMeterBadge) {
        heroMeterBadge.textContent = "22%";
        heroMeterBadge.className = "px-md py-xs rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm tabular-nums";
      }
      if (heroMeterText) heroMeterText.textContent = "22%";

      if (heroRihinState) {
        heroRihinState.textContent = TeachBackI18n.t("rihin_confused");
        heroRihinState.className = "font-label text-label-sm text-light-secondary font-semibold";
      }
      if (heroRihinQuote) {
        heroRihinQuote.textContent = TeachBackI18n.t("rihin_quote_1");
      }
      if (heroRihinMouth) heroRihinMouth.setAttribute("d", "M28 49 Q36 43 44 49");
      if (heroRihinBrows) heroRihinBrows.setAttribute("d", "M24 30 L35 32 M56 30 L45 32");

      if (heroDemoBtn) {
        const span = heroDemoBtn.querySelector("span[data-i18n]");
        if (span) span.textContent = TeachBackI18n.t("hero_demo_btn");
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (heroDemoBtn) {
      heroDemoBtn.addEventListener("click", () => {
        demoSolved = !demoSolved;
        updateHeroDemoUI();
      });
    }

    document.addEventListener("teachback:langchange", () => {
      updateHeroDemoUI();
    });
  });
})();
