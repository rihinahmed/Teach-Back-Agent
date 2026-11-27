/**
 * Teach-Back Post-Session Teaching Report
 */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const stored = JSON.parse(localStorage.getItem("teachback_latest_report") || "{}");

    const topic = urlParams.get("topic") || stored.topic || "photosynthesis";
    const score = parseInt(urlParams.get("score") || stored.score || "84", 10);
    const turns = parseInt(urlParams.get("turns") || stored.turns || "8", 10);
    const resolved = parseInt(urlParams.get("resolved") || stored.resolvedCount || "2", 10);

    const scoreValue = document.getElementById("scoreValue");
    const scoreRing = document.getElementById("scoreRing");
    const heroSub = document.getElementById("heroSub");
    const topicPill = document.getElementById("topicPill");
    const btnDash = document.getElementById("btnDash");
    const btnAgain = document.getElementById("btnAgain");
    const printBtn = document.getElementById("printBtn");

    function updateReportUI() {
      const lang = TeachBackI18n.getLang();
      const topicName = topic === "photosynthesis"
        ? (lang === "en" ? "Photosynthesis" : "সালোকসংশ্লেষণ")
        : topic === "quadratic"
        ? (lang === "en" ? "Quadratic Equations" : "দ্বিঘাত সমীকরণ")
        : (lang === "en" ? "Newton's Laws" : "নিউটনের সূত্র");

      if (topicPill) {
        topicPill.textContent = `${topicName} · ${turns} ${lang === "en" ? "Turns" : "ধাপ"}`;
      }

      if (scoreValue) {
        scoreValue.textContent = `${score}%`;
      }

      if (scoreRing) {
        const circumference = 251; // 2 * PI * 40
        const offset = circumference - (score / 100) * circumference;
        scoreRing.style.strokeDasharray = circumference;
        scoreRing.style.strokeDashoffset = offset;
      }

      if (heroSub) {
        heroSub.textContent = lang === "en"
          ? `Rihin's understanding rose from 18% to ${score}%. (${resolved}/3 misconceptions resolved)`
          : `রিহিনের বোঝার মাত্রা ১৮% থেকে ${score}%-এ উঠেছে। (${resolved}/৩টি ভুল ধারণা দূর হয়েছে)`;
      }
    }

    updateReportUI();

    document.addEventListener("teachback:langchange", updateReportUI);

    if (btnDash) {
      btnDash.addEventListener("click", () => {
        window.location.href = "student_dashboard.html";
      });
    }

    if (btnAgain) {
      btnAgain.addEventListener("click", () => {
        window.location.href = "topic_picker.html";
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }
  });
})();
