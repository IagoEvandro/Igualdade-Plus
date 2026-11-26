# Igualdade+ | ODS 10

Projeto reorganizado em MVC no backend e separação por tipo de arquivo no frontend.

## Estrutura
- `backend/models`: schemas e dados (protótipo em memória).
- `backend/controllers`: regras de negócio.
- `backend/routes`: endpoints e roteamento.
- `frontend/html`: páginas HTML.
- `frontend/css`: estilos.
- `frontend/js`: scripts.
- `main.py`: configuração e inicialização FastAPI.

## Executar
Windows: execute `iniciar.bat`.
Linux/macOS: `chmod +x iniciar_linux_mac.sh` e execute o script.
Ou: `python -m pip install -r requirements.txt` e `python -m uvicorn main:app --reload`.
Acesse http://127.0.0.1:8000 e API docs em http://127.0.0.1:8000/docs.

## Observação
Dados ficam em memória e são perdidos ao encerrar. API demonstrativa sem autenticação/autorização; não exponha nem use dados reais.


## Comunicação e banco de dados
- `frontend/js/api.js`: centraliza as requisições HTTP para a API.
- `backend/database/connection.py`: conexão MySQL preparada via variáveis de ambiente (`MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`).
- A conexão MySQL está preparada, mas ainda não foi integrada aos controllers/modelos; o protótipo continua usando armazenamento em memória até a implementação do login e persistência.
