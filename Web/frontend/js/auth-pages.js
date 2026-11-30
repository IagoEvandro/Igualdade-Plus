document.addEventListener("DOMContentLoaded", () => {
    const API = "/api/auth";
    const TOKEN_KEY = "access_token";

    async function enviar(rota, dados) {
        const resposta = await fetch(`${API}/${rota}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json().catch(() => ({}));

        if (!resposta.ok) {
            throw new Error(
                resultado.detail || "Não foi possível concluir a solicitação."
            );
        }

        return resultado;
    }

    // Cadastro
    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const message = document.getElementById("register-message");
            message.textContent = "Enviando cadastro...";

            try {
                const formData = new FormData(registerForm);

                const dados = {
                    name: String(formData.get("name") || "").trim(),
                    email: String(formData.get("email") || "").trim(),
                    password: String(formData.get("password") || "")
                };

                const resultado = await enviar("register", dados);

                message.textContent =
                    `Cadastro realizado com sucesso. ID: ${resultado.id}. Agora entre na sua conta.`;

                registerForm.reset();

            } catch (error) {
                message.textContent = error.message;
            }
        });
    }

    // Login
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const message = document.getElementById("login-message");
            const submitButton = loginForm.querySelector(
                'button[type="submit"]'
            );

            message.textContent = "Autenticando...";

            if (submitButton) {
                submitButton.disabled = true;
            }

            try {
                const formData = new FormData(loginForm);

                const dados = {
                    email: String(formData.get("email") || "").trim(),
                    password: String(formData.get("password") || "")
                };

                const resultado = await enviar("login", dados);

                if (!resultado.access_token) {
                    throw new Error(
                        "O servidor não retornou o token de autenticação."
                    );
                }

                localStorage.setItem(
                    TOKEN_KEY,
                    resultado.access_token
                );

                message.textContent = "Login realizado. Redirecionando...";

                window.setTimeout(() => {
                    window.location.replace("/");
                }, 500);

            } catch (error) {
                message.textContent = error.message;

                if (submitButton) {
                    submitButton.disabled = false;
                }
            }
        });
    }

    // Logout
    const logoutButton = document.getElementById("logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            localStorage.removeItem(TOKEN_KEY);

            window.location.replace(
                "/frontend/html/login.html"
            );
        });
    }
});