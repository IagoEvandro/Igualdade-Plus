const API = '/api/accounts';

const r = document.getElementById('register-form');

if (r) {
    r.addEventListener('submit', async (e) => {
        e.preventDefault();

        const m = document.getElementById('register-message');
        m.textContent = 'Enviando...';

        try {
            const d = Object.fromEntries(new FormData(r));

            const x = await fetch(API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(d)
            });

            const j = await x.json();

            if (!x.ok) {
                throw new Error(j.detail || 'Não foi possível cadastrar.');
            }

            m.textContent = 'Cadastro enviado com sucesso.';
            r.reset();

        } catch (err) {
            m.textContent = 'API indisponível ou erro: ' + err.message;
        }
    });
}

const l = document.getElementById('login-form');

if (l) {
    l.addEventListener('submit', async (e) => {
        e.preventDefault();

        const m = document.getElementById('login-message');
        m.textContent = 'Entrando...';

        try {
            const d = Object.fromEntries(new FormData(l));

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: d.email,
                    password: d.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Erro no login.');
            }

            localStorage.setItem('access_token', data.access_token);

            m.textContent = 'Login realizado com sucesso.';

            window.location.href = 'home.html';

        } catch (err) {
            m.textContent = 'Erro: ' + err.message;
        }
    });
}