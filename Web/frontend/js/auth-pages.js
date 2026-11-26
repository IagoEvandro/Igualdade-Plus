
const REGISTER_API = '/api/auth/register';
const LOGIN_API = '/api/auth/login';

// Cadastro
const registerForm = document.getElementById('register-form');

if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const message = document.getElementById('register-message');
        message.textContent = 'Enviando...';

        try {
            const formData = new FormData(registerForm);

            const response = await fetch(REGISTER_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Não foi possível cadastrar.');
            }

            message.textContent = 'Cadastro realizado com sucesso.';
            registerForm.reset();

        } catch (error) {
            message.textContent = error.message;
        }
    });
}

// Login
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const message = document.getElementById('login-message');
        message.textContent = 'Autenticando...';

        try {
            const formData = new FormData(loginForm);

            const response = await fetch(LOGIN_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.get('email'),
                    password: formData.get('password')
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Falha no login.');
            }

            localStorage.setItem('access_token', data.access_token);

            message.textContent = 'Login realizado com sucesso.';

        } catch (error) {
            message.textContent = error.message;
        }
    });
}
