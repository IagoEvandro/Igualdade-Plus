from fastapi import APIRouter
from backend.controllers.opportunity_controller import (
    list_opportunities,
    register_opportunity
)
from backend.models.schemas import OpportunityCreate

router = APIRouter(prefix="/api/opportunities", tags=["Oportunidades"])

@router.get("/")
def get_opportunities():
    return list_opportunities()

@router.post("/")
def post_opportunity(data: OpportunityCreate):
    return register_opportunity(data)