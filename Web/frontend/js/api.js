// Centraliza a comunicação HTTP entre o frontend e a API FastAPI.
const API_BASE = '/api';

async function request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        }
    });

    if (response.status === 204) return null;

    const data = await response.json().catch(() => ({
        detail: 'Resposta inválida'
    }));

    if (!response.ok) {
        throw new Error(
            typeof data.detail === 'string'
                ? data.detail
                : 'Erro na solicitação'
        );
    }

    return data;
}

const apiClient = {
    get: endpoint => request(endpoint),

    post: (endpoint, body) =>
        request(endpoint, {
            method: 'POST',
            body: JSON.stringify(body)
        }),

    patch: (endpoint, body) =>
        request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body)
        }),

    delete: endpoint =>
        request(endpoint, {
            method: 'DELETE'
        })
};

// Autenticação
async function loginUser(email, password) {
    return apiClient.post('/auth/login', {
        email,
        password
    });
}