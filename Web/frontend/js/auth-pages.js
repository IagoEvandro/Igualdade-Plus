
document.addEventListener("DOMContentLoaded", () => {
    const API = "/api/auth";
    const TOKEN_KEY = "access_token";

    // Exibe o menu para visitantes.
    function mostrarVisitante() {
        const login = document.getElementById("login-link");
        const cadastro = document.getElementById("register-link");
        const nome = document.getElementById("nav-user-name");
        const sair = document.getElementById("logout-button");

        if (login) login.hidden = false;
        if (cadastro) cadastro.hidden = false;
        if (nome) nome.hidden = true;
        if (sair) sair.hidden = true;
    }

    // Exibe o menu para usuários autenticados.
    function mostrarUsuario(usuario) {
        const login = document.getElementById("login-link");
        const cadastro = document.getElementById("register-link");
        const nome = document.getElementById("nav-user-name");
        const sair = document.getElementById("logout-button");

        if (login) login.hidden = true;
        if (cadastro) cadastro.hidden = true;

        if (nome) {
            nome.textContent = `Olá, ${usuario.name}`;
            nome.hidden = false;
        }

        if (sair) sair.hidden = false;
    }

    // Consulta o usuário autenticado no backend.
    async function atualizarMenu() {
        const token = localStorage.getItem(TOKEN_KEY);

        if (!token) {
            mostrarVisitante();
            return;
        }

        try {
            const resposta = await fetch(`${API}/me`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const usuario = await resposta.json();

            if (resposta.status === 401) {
                localStorage.removeItem(TOKEN_KEY);
                mostrarVisitante();
                return;
            }

            if (!resposta.ok) {
                throw new Error("Não foi possível verificar a sessão.");
            }

            mostrarUsuario(usuario);

        } catch (erro) {
            console.error("Erro ao verificar sessão:", erro);
            mostrarVisitante();
        }
    }

    // Envio de requisições de autenticação.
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

    // Cadastro.
    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const message = document.getElementById("register-message");
            message.textContent = "Enviando cadastro...";

            try {
                const formData = new FormData(registerForm);

                const resultado = await enviar("register", {
                    name: String(formData.get("name") || "").trim(),
                    email: String(formData.get("email") || "").trim(),
                    password: String(formData.get("password") || "")
                });

                message.textContent =
                    `Cadastro realizado com sucesso. ID: ${resultado.id}.`;

                registerForm.reset();

            } catch (erro) {
                message.textContent = erro.message;
            }
        });
    }

    // Login.
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const message = document.getElementById("login-message");
            const button = loginForm.querySelector(
                'button[type="submit"]'
            );

            message.textContent = "Autenticando...";

            if (button) button.disabled = true;

            try {
                const formData = new FormData(loginForm);

                const resultado = await enviar("login", {
                    email: String(formData.get("email") || "").trim(),
                    password: String(formData.get("password") || "")
                });

                if (!resultado.access_token) {
                    throw new Error("Token de autenticação não recebido.");
                }

                localStorage.setItem(
                    TOKEN_KEY,
                    resultado.access_token
                );

                message.textContent = "Login realizado! Redirecionando...";

                window.location.replace("/");

            } catch (erro) {
                message.textContent = erro.message;

                if (button) button.disabled = false;
            }
        });
    }

    // Logout.
    const logoutButton = document.getElementById("logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", (event) => {
            event.preventDefault();

            localStorage.removeItem(TOKEN_KEY);

            window.location.replace("/");
        });
    }

    // Atualiza o menu ao carregar a página.
    atualizarMenu();
});
