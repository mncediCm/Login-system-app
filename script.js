(() => {
  const DEMO_ACCOUNT = {
    email: "demo@example.com",
    password: "Password123!"
  };
  const SESSION_KEY = "northstar-auth-session";
  const REMEMBER_KEY = "northstar-remembered-user";
  const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

  const form = document.querySelector("#loginForm");
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");
  const rememberInput = document.querySelector("#remember");
  const emailError = document.querySelector("#emailError");
  const passwordError = document.querySelector("#passwordError");
  const formMessage = document.querySelector("#formMessage");
  const togglePassword = document.querySelector("#togglePassword");
  const strengthFill = document.querySelector("#strengthFill");
  const strengthText = document.querySelector("#strengthText");
  const loginView = document.querySelector("#loginView");
  const dashboardView = document.querySelector("#dashboardView");
  const signedInEmail = document.querySelector("#signedInEmail");
  const avatar = document.querySelector("#avatar");

  function setError(input, element, message) {
    element.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
  }

  function validateEmail(showEmpty = true) {
    const value = emailInput.value.trim();
    if (!value && showEmpty) {
      setError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (value && !EMAIL_PATTERN.test(value)) {
      setError(emailInput, emailError, "Enter a valid email address.");
      return false;
    }
    setError(emailInput, emailError, "");
    return Boolean(value);
  }

  function validatePassword(showEmpty = true) {
    const value = passwordInput.value;
    if (!value && showEmpty) {
      setError(passwordInput, passwordError, "Please enter your password.");
      return false;
    }
    setError(passwordInput, passwordError, "");
    return Boolean(value);
  }

  function getStrength(password) {
    if (!password) return { label: "Not entered", score: 0 };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (password.length >= 12) score++;

    if (score <= 2) return { label: "Weak", score: 1 };
    if (score <= 3) return { label: "Medium", score: 2 };
    return { label: "Strong", score: 3 };
  }

  function updateStrength() {
    const strength = getStrength(passwordInput.value);
    const widths = ["0%", "33%", "66%", "100%"];
    const colors = ["transparent", "#ff8995", "#ffd166", "#55e2ae"];
    strengthFill.style.width = widths[strength.score];
    strengthFill.style.background = colors[strength.score];
    strengthText.innerHTML = `Password strength: <strong>${strength.label}</strong>`;
  }

  function showDashboard(email) {
    signedInEmail.textContent = email;
    avatar.textContent = email.charAt(0).toUpperCase();
    loginView.classList.add("is-hidden");
    dashboardView.classList.remove("is-hidden");
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(REMEMBER_KEY);
  }

  function saveSession(email, remember) {
    clearSession();
    const session = JSON.stringify({ email, authenticated: true });
    if (remember) {
      localStorage.setItem(SESSION_KEY, session);
      localStorage.setItem(REMEMBER_KEY, email);
    } else {
      sessionStorage.setItem(SESSION_KEY, session);
    }
  }

  function restoreSession() {
    const saved = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;
    try {
      const session = JSON.parse(saved);
      if (session.authenticated && session.email) showDashboard(session.email);
    } catch {
      clearSession();
    }
  }

  emailInput.addEventListener("input", () => {
    if (emailInput.value.trim()) validateEmail(false);
    else setError(emailInput, emailError, "");
  });

  passwordInput.addEventListener("input", () => {
    if (passwordInput.value) validatePassword(false);
    else setError(passwordInput, passwordError, "");
    updateStrength();
  });

  togglePassword.addEventListener("click", () => {
    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    togglePassword.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    togglePassword.setAttribute("aria-pressed", String(!showing));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    if (!emailValid || !passwordValid) {
      formMessage.textContent = "Please correct the fields above.";
      return;
    }

    const email = emailInput.value.trim().toLowerCase();
    if (email !== DEMO_ACCOUNT.email || passwordInput.value !== DEMO_ACCOUNT.password) {
      formMessage.textContent = "Email or password is incorrect. Check the demo credentials below.";
      return;
    }

    saveSession(email, rememberInput.checked);
    showDashboard(email);
  });

  document.querySelector("#logoutButton").addEventListener("click", () => {
    clearSession();
    form.reset();
    passwordInput.type = "password";
    togglePassword.setAttribute("aria-label", "Show password");
    togglePassword.setAttribute("aria-pressed", "false");
    setError(emailInput, emailError, "");
    setError(passwordInput, passwordError, "");
    formMessage.textContent = "";
    updateStrength();
    dashboardView.classList.add("is-hidden");
    loginView.classList.remove("is-hidden");
    emailInput.focus();
  });

  document.querySelector("#forgotLink").addEventListener("click", (event) => {
    event.preventDefault();
    formMessage.textContent = "Password recovery is not connected in this demo.";
  });

  document.querySelector("#registerLink").addEventListener("click", (event) => {
    event.preventDefault();
    formMessage.textContent = "Registration is not connected in this demo.";
  });

  document.querySelectorAll(".social-button").forEach((button) => {
    button.addEventListener("click", () => {
      formMessage.textContent = "Social sign-in is a visual demo and is not connected.";
    });
  });

  updateStrength();
  restoreSession();
})();
