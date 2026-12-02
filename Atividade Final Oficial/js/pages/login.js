
// =====================================
// LOGIN - CONTA COMIGO
// =====================================

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// Mostrar ou ocultar senha
togglePassword.addEventListener("click", () => {

    const showingPassword = passwordInput.type === "text";

    passwordInput.type = showingPassword ? "password" : "text";

    togglePassword.innerHTML = showingPassword
        ? '<i class="fa-regular fa-eye"></i>'
        : '<i class="fa-regular fa-eye-slash"></i>';

});

// Simulação de login
loginForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        return;
    }

    // Redireciona para a Visão Geral
    window.location.href = "dashboard.html";

});

// Links demonstrativos
document.getElementById("forgotPassword").addEventListener("click", (event) => {
    event.preventDefault();
    alert("A recuperação de senha estará disponível em uma próxima versão.");
});

document.getElementById("registerLink").addEventListener("click", (event) => {
    event.preventDefault();
    alert("O cadastro de novos usuários estará disponível em uma próxima versão.");
});
