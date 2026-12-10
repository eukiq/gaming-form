/* ========================================
   GAMING FORM
   LOGIN, CADASTRO E VALIDAÇÕES
======================================== */

/* ========================================
   1. SELEÇÃO DOS ELEMENTOS
======================================== */

// Formulários
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");

// Containers
const loginContainer = document.querySelector(
  ".form-container:not(.register-container)",
);

const registerContainer = document.querySelector(".register-container");

// Links de alternância
const showRegister = document.querySelector("#show-register");
const showLogin = document.querySelector("#show-login");

// Campos de senha
const registerPassword = document.querySelector("#register-password");
const confirmPassword = document.querySelector("#confirm-password");

/* ========================================
   2. MENSAGENS DE FEEDBACK
======================================== */

// Cria uma área de mensagem para cada formulário
function createFeedback(form) {
  const feedback = document.createElement("p");

  feedback.classList.add("form-feedback");

  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");

  form.insertAdjacentElement("afterend", feedback);

  return feedback;
}

// Áreas de feedback
const loginFeedback = createFeedback(loginForm);
const registerFeedback = createFeedback(registerForm);

// Exibe mensagens
function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `form-feedback ${type}`;
}

// Limpa mensagens
function clearMessage(element) {
  element.textContent = "";
  element.className = "form-feedback";
}

/* ========================================
   3. ALTERNÂNCIA DOS FORMULÁRIOS
======================================== */

// Abre o cadastro
function openRegister() {
  loginContainer.classList.remove("is-active");
  registerContainer.classList.add("is-active");

  clearMessage(loginFeedback);
  clearMessage(registerFeedback);
}

// Abre o login
function openLogin() {
  registerContainer.classList.remove("is-active");
  loginContainer.classList.add("is-active");

  clearMessage(loginFeedback);
  clearMessage(registerFeedback);
}

// Evento para abrir cadastro
showRegister.addEventListener("click", (event) => {
  event.preventDefault();

  openRegister();
});

// Evento para voltar ao login
showLogin.addEventListener("click", (event) => {
  event.preventDefault();

  openLogin();
});

/* ========================================
   4. VALIDAÇÃO DAS SENHAS
======================================== */

function validatePassword() {
  if (confirmPassword.value === "") {
    confirmPassword.setCustomValidity("");
    return;
  }

  if (registerPassword.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("As senhas não coincidem.");
  } else {
    confirmPassword.setCustomValidity("");
  }
}

// Verifica alterações na senha principal
registerPassword.addEventListener("input", () => {
  validatePassword();
});

// Verifica alterações na confirmação
confirmPassword.addEventListener("input", () => {
  validatePassword();
});

/* ========================================
   5. ENVIO DO CADASTRO
======================================== */

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  validatePassword();

  if (!registerForm.checkValidity()) {
    registerForm.reportValidity();
    return;
  }

  showMessage(registerFeedback, "Conta criada com sucesso!", "success");

  registerForm.reset();

  confirmPassword.setCustomValidity("");
});

/* ========================================
   6. ENVIO DO LOGIN
======================================== */

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!loginForm.checkValidity()) {
    loginForm.reportValidity();
    return;
  }

  showMessage(loginFeedback, "Acesso realizado com sucesso!", "success");
});

/* ========================================
   7. LIMPEZA DAS MENSAGENS
======================================== */

// Limpa feedback ao alterar campos do login
loginForm.addEventListener("input", () => {
  clearMessage(loginFeedback);
});

// Limpa feedback ao alterar campos do cadastro
registerForm.addEventListener("input", () => {
  clearMessage(registerFeedback);
});
