
from fastapi import APIRouter, Response

from backend.controllers import opportunity_controller as controller
from backend.models.opportunity import OpportunityCreate

router = APIRouter(
    prefix="/api/opportunities",
    tags=["Oportunidades"]
)


@router.get("")
def list_all():
    return controller.list_all()


@router.post("", status_code=201)
def create(payload: OpportunityCreate):
    return controller.create(payload)


@router.delete("/{opportunity_id}", status_code=204)
def delete(opportunity_id: int):
    controller.delete(opportunity_id)
    return Response(status_code=204)
