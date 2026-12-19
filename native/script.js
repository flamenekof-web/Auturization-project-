(() => {
  // Захардкоженная правильная комбинация данных
  const DEMO_USER = {
    login: "demo@example.com",
    password: "Demo123!",
  };

  const STORAGE_KEY = "auth-demo-session";

  const form = document.getElementById("login-form");

  if (!form) {
    return;
  }

  const loginInput = document.getElementById("login");
  const passwordInput = document.getElementById("password");
  const loginError = document.getElementById("login-error");
  const passwordError = document.getElementById("password-error");
  const status = document.getElementById("form-status");
  const togglePassword = document.getElementById("toggle-password");
  const submitButton = document.getElementById("submit-button");
  const buttonText = submitButton.querySelector(".button__text");
  const rememberInput = document.getElementById("remember");
  const socialButtons = document.querySelectorAll(".social__button");

  // Стрелочная функция
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const setFieldError = (input, errorElement, message) => {
    input.setAttribute("aria-invalid", message ? "true" : "false");
    errorElement.textContent = message;

    const field = input.closest(".field");

    if (!field) {
      return;
    }

    field.classList.remove("field--invalid");

    if (message) {
      // Перезапуск анимации дрожания
      void field.offsetWidth;
      field.classList.add("field--invalid");
    }
  };

  // Именованная функция
  function validateLogin() {
    const value = loginInput.value.trim();
    let message = "";

    if (!value) {
      message = "Введите email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = "Введите корректный email, например demo@example.com.";
    }

    setFieldError(loginInput, loginError, message);

    return !message;
  }

  // Именованная функция
  function validatePassword() {
    const value = passwordInput.value;
    let message = "";

    if (!value) {
      message = "Введите пароль.";
    } else if (value.length < 8) {
      message = "Пароль должен содержать минимум 8 символов.";
    } else if (!/[0-9]/.test(value)) {
      message = "Пароль должен содержать хотя бы одну цифру.";
    } else if (!/[A-ZА-ЯЁ]/.test(value)) {
      message = "Пароль должен содержать хотя бы одну заглавную букву.";
    } else if (!/[a-zа-яё]/.test(value)) {
      message = "Пароль должен содержать хотя бы одну строчную букву.";
    }

    setFieldError(passwordInput, passwordError, message);

    return !message;
  }

  const showStatus = (message, type = "info") => {
    status.textContent = message;
    status.className = "form-status";

    if (type) {
      status.classList.add(`form-status--${type}`);
    }
  };

  const setButtonLoading = (isLoading) => {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle("button--loading", isLoading);
    buttonText.textContent = isLoading ? "Проверяем…" : "Войти";
  };

  // Бонусная анимация конфетти
  function createConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const colors = [
      "#3b82f6",
      "#22c55e",
      "#f59e0b",
      "#ef4444",
      "#a855f7",
      "#f97316",
    ];

    for (let i = 0; i < 90; i += 1) {
      const piece = document.createElement("span");

      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${10 + Math.random() * 10}px`;
      piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;

      document.body.appendChild(piece);

      setTimeout(() => {
        piece.remove();
      }, 5000);
    }
  }

  const saveSession = (login, remember) => {
    const payload = {
      login,
      remember,
      savedAt: new Date().toISOString(),
      passwordSaved: false,
    };

    const storage = remember ? localStorage : sessionStorage;

    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
  };

  const restoreSession = () => {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      sessionStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  // Восстановление сохранённых данных при загрузке
  const savedSession = restoreSession();

  if (savedSession && savedSession.login) {
    loginInput.value = savedSession.login;
    rememberInput.checked = Boolean(savedSession.remember);

    showStatus(
      `Найден сохранённый логин: ${savedSession.login}. Пароль не сохранялся.`,
      "info"
    );
  }

  // Обработчики событий

  togglePassword.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.textContent = isHidden ? "Скрыть" : "Показать";
    togglePassword.setAttribute("aria-pressed", String(isHidden));
  });

  loginInput.addEventListener("blur", () => {
    validateLogin();
  });

  passwordInput.addEventListener("blur", () => {
    validatePassword();
  });

  loginInput.addEventListener("input", () => {
    if (loginInput.getAttribute("aria-invalid") === "true") {
      validateLogin();
    }
  });

  passwordInput.addEventListener("input", () => {
    if (passwordInput.getAttribute("aria-invalid") === "true") {
      validatePassword();
    }
  });

  rememberInput.addEventListener("change", () => {
    if (rememberInput.checked) {
      showStatus(
        "Сессия будет сохранена между запусками браузера. В демо сохраняется только логин.",
        "info"
      );
    } else {
      showStatus(
        "Сессия будет действовать только до закрытия вкладки. В демо сохраняется только логин.",
        "info"
      );
    }
  });

  socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showStatus(
        `Демо: вход через ${button.dataset.provider} пока не подключён.`,
        "info"
      );
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isLoginValid = validateLogin();
    const isPasswordValid = validatePassword();

    if (!isLoginValid || !isPasswordValid) {
      showStatus("Проверьте правильность заполнения формы.", "error");

      if (!isLoginValid) {
        loginInput.focus();
      } else {
        passwordInput.focus();
      }

      return;
    }

    setButtonLoading(true);
    showStatus("Выполняется вход…", "info");

    // Имитация запроса к серверу
    await delay(900);

    const loginValue = loginInput.value.trim();
    const passwordValue = passwordInput.value;

    // Проверка захардкоженной пары логин/пароль
    if (
      loginValue.toLowerCase() === DEMO_USER.login.toLowerCase() &&
      passwordValue === DEMO_USER.password
    ) {
      saveSession(loginValue, rememberInput.checked);

      showStatus(
        `Успешный вход. Сохранён логин: ${loginValue}. Пароль не сохранялся.`,
        "success"
      );

      createConfetti();

      passwordInput.value = "";
      setFieldError(passwordInput, passwordError, "");
    } else {
      showStatus("Неверный логин или пароль.", "error");

      passwordInput.value = "";
      setFieldError(passwordInput, passwordError, "");
      passwordInput.focus();
    }

    setButtonLoading(false);
  });
})();