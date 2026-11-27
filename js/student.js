/**
 * Teach-Back Student Dashboard
 */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const teachRihinBtn = document.getElementById("teachRihinBtn");
    const userGreeting = document.getElementById("userGreeting");

    // Load active user profile if available
    const user = JSON.parse(localStorage.getItem("teachback_user") || "{}");
    if (user.name && userGreeting) {
      const lang = TeachBackI18n.getLang();
      userGreeting.textContent = lang === "en" ? `Welcome back, ${user.name}` : `স্বাগতম, ${user.name}`;
    }

    if (teachRihinBtn) {
      teachRihinBtn.addEventListener("click", () => {
        window.location.href = "topic_picker.html";
      });
    }

    // Connect past session cards to teaching report
    document.querySelectorAll(".past-session-card").forEach((card) => {
      card.addEventListener("click", () => {
        const topic = card.dataset.topic || "photosynthesis";
        const score = card.dataset.score || "84";
        window.location.href = `teaching_report.html?topic=${encodeURIComponent(topic)}&score=${encodeURIComponent(score)}&turns=8&resolved=2`;
      });
    });

    // Language change updates
    document.addEventListener("teachback:langchange", () => {
      const u = JSON.parse(localStorage.getItem("teachback_user") || "{}");
      if (u.name && userGreeting) {
        const l = TeachBackI18n.getLang();
        userGreeting.textContent = l === "en" ? `Welcome back, ${u.name}` : `স্বাগতম, ${u.name}`;
      }
    });
  });
})();
