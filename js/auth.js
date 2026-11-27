/**
 * Teach-Back Authentication (Sign In / Sign Up)
 */
(function () {
  let role = "student";
  let mode = "signin"; // "signin" | "signup"

  document.addEventListener("DOMContentLoaded", () => {
    const authForm = document.getElementById("authForm");
    const roleBtns = document.querySelectorAll(".role-btn");
    const passInput = document.getElementById("passInput");
    const togglePass = document.getElementById("togglePass");
    const authToast = document.getElementById("authToast");
    const switchPrompt = document.getElementById("switchPrompt");
    const authHeading = document.getElementById("authHeading");
    const submitBtnSpan = document.getElementById("submitBtnSpan");
    const signupExtraFields = document.getElementById("signupExtraFields");

    // Handle Role Switching
    roleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        role = btn.dataset.role;
        roleBtns.forEach((b) => {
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
      });
    });

    // Toggle Password Visibility
    if (togglePass && passInput) {
      togglePass.addEventListener("click", () => {
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        const icon = togglePass.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = isPass ? "visibility_off" : "visibility";
      });
    }

    // Toggle between Sign In and Sign Up
    if (switchPrompt) {
      switchPrompt.addEventListener("click", (e) => {
        e.preventDefault();
        mode = mode === "signin" ? "signup" : "signin";
        const isSignup = mode === "signup";

        if (signupExtraFields) {
          signupExtraFields.classList.toggle("hidden", !isSignup);
        }

        if (authHeading) {
          authHeading.textContent = isSignup
            ? TeachBackI18n.t("auth_title_signup")
            : TeachBackI18n.t("auth_title_signin");
        }

        if (submitBtnSpan) {
          submitBtnSpan.textContent = isSignup
            ? TeachBackI18n.t("submit_btn_signup")
            : TeachBackI18n.t("submit_btn_signin");
        }

        switchPrompt.textContent = isSignup
          ? TeachBackI18n.t("switch_to_signin")
          : TeachBackI18n.t("switch_to_signup");
      });
    }

    // Handle Submit & Direct Redirection
    if (authForm) {
      authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("emailInput");
        const nameInput = document.getElementById("nameInput");

        const user = {
          role,
          email: emailInput ? emailInput.value : "student@university.edu.bd",
          name: nameInput && nameInput.value ? nameInput.value : (role === "student" ? "Nusrat Jahan" : "Prof. Aminul Islam")
        };

        localStorage.setItem("teachback_user", JSON.stringify(user));

        if (authToast) {
          authToast.classList.remove("hidden");
          authToast.textContent = TeachBackI18n.getLang() === "en"
            ? `Signed in as ${user.name} (${role})! Redirecting...`
            : `${user.name} হিসেবে সফলভাবে প্রবেশ করেছেন! ড্যাশবোর্ডে নেওয়া হচ্ছে...`;
        }

        TeachBackApp.playSuccessChime();

        // Smooth transition to corresponding portal
        setTimeout(() => {
          if (role === "teacher") {
            window.location.href = "teacher_dashboard.html";
          } else {
            window.location.href = "student_dashboard.html";
          }
        }, 600);
      });
    }
  });
})();
