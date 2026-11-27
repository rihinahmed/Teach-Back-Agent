/**
 * Teach-Back Educator / Teacher Dashboard
 */
(function () {
  let isAnon = false;

  document.addEventListener("DOMContentLoaded", () => {
    const anonBtn = document.getElementById("anonBtn");
    const heatDetail = document.getElementById("heatDetail");
    const copyCodeBtn = document.getElementById("copyCodeBtn");
    const joinCodeText = document.getElementById("joinCodeText");
    const exportBtn = document.getElementById("exportBtn");
    const filterSelect = document.getElementById("classFilterSelect");

    // Heatmap cell selection
    document.querySelectorAll(".heat-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        document.querySelectorAll(".heat-cell").forEach((c) => c.classList.remove("ring-2", "ring-light-primary"));
        cell.classList.add("ring-2", "ring-light-primary");

        if (heatDetail) {
          const detail = cell.dataset.detail;
          const lang = TeachBackI18n.getLang();
          const count = cell.dataset.count || "14";
          const concept = cell.dataset.concept || "Key concept";

          heatDetail.innerHTML = `
            <div class="flex flex-col gap-xs p-md rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              <div class="flex items-center justify-between">
                <span class="font-title text-title-md text-light-on-surface font-semibold">${concept}</span>
                <span class="px-sm py-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm font-semibold">${count} students stuck</span>
              </div>
              <p class="font-body text-body-md text-light-on-surface-variant">${detail}</p>
              <div class="mt-xs pt-xs border-t border-light-outline-variant flex items-center justify-between text-label-sm text-light-primary">
                <span>💡 Suggested 5-minute remedial prompt provided</span>
                <button type="button" class="underline font-semibold" onclick="alert('Teaching suggestion: Ask class whether solar panels or water pumps generate the plant\\'s electricity, comparing light energy to metabolic energy.')">View Intervention Prompt</button>
              </div>
            </div>
          `;
        }
      });
    });

    // Anonymize Student Names
    if (anonBtn) {
      anonBtn.addEventListener("click", () => {
        isAnon = !isAnon;
        anonBtn.setAttribute("aria-pressed", String(isAnon));
        anonBtn.classList.toggle("bg-light-primary", isAnon);
        anonBtn.classList.toggle("text-light-on-primary", isAnon);
        anonBtn.classList.toggle("bg-light-surface-container-lowest", !isAnon);
        anonBtn.classList.toggle("text-light-on-surface-variant", !isAnon);

        document.querySelectorAll(".student-name").forEach((el) => {
          el.textContent = isAnon ? el.dataset.anon : el.dataset.real;
        });
      });
    }

    // Copy Join Code
    if (copyCodeBtn && joinCodeText) {
      copyCodeBtn.addEventListener("click", () => {
        const orig = "BD-8421";
        if (navigator.clipboard) {
          navigator.clipboard.writeText(orig).catch(() => {});
        }
        joinCodeText.textContent = TeachBackI18n.getLang() === "en" ? "Copied!" : "কপি হয়েছে!";
        TeachBackApp.playSuccessChime();
        setTimeout(() => {
          joinCodeText.textContent = orig;
        }, 1300);
      });
    }

    // Export CSV / Report
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const csvContent = "data:text/csv;charset=utf-8,"
          + "Student Name,Roll,Sessions,Misconceptions Resolved,Avg Understanding Score\n"
          + "Nusrat Jahan,01,4,7,84%\n"
          + "Fahim Ahmed,02,2,3,62%\n"
          + "Farhana Karim,03,5,9,91%\n"
          + "Tanvir Hasan,04,3,5,76%\n";

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "TeachBack_Class8_Misconception_Report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }

    // Filter Change
    if (filterSelect) {
      filterSelect.addEventListener("change", () => {
        const val = filterSelect.value;
        const heatGrid = document.getElementById("heatGrid");
        if (heatGrid) {
          heatGrid.classList.add("opacity-50");
          setTimeout(() => {
            heatGrid.classList.remove("opacity-50");
          }, 180);
        }
      });
    }
  });
})();
