
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.routes.account_routes import router as account_router
from backend.routes.opportunity_routes import router as opportunity_router
from backend.routes.auth_routes import router as auth_router

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Igualdade+ | ODS 10",
    version="2.0.0",
    description="API organizada em MVC"
)

# Rotas da API
app.include_router(auth_router)
app.include_router(account_router)
app.include_router(opportunity_router)

# Arquivos estáticos
app.mount(
    "/frontend",
    StaticFiles(directory=BASE_DIR / "frontend"),
    name="frontend"
)

# Página inicial
@app.get("/", include_in_schema=False)
def home():
    return FileResponse(BASE_DIR / "frontend/html/index.html")

# Verificação da API
@app.get("/api/health")
def health():
    return {"status": "ok"}
