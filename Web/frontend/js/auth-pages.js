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
                headers: { 'Content-Type': 'application/json' },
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
        m.textContent = 'Autenticando...';

        try {
            const formData = new FormData(l);

            const email = formData.get('email');
            const password = formData.get('password');

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Falha no login.');
            }

            localStorage.setItem('access_token', data.access_token);

            m.textContent = 'Login realizado com sucesso.';

        } catch (err) {
            m.textContent = err.message;
        }
    });
}