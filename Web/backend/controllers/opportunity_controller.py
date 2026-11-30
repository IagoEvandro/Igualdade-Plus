
from fastapi import HTTPException

from backend.models.opportunity_model import (
    get_all_opportunities,
    create_opportunity,
    delete_opportunity
)


def list_all():
    return get_all_opportunities()


def create(data):
    return create_opportunity(
        data.name,
        data.category,
        data.description
    )


def delete(opportunity_id):
    deleted = delete_opportunity(opportunity_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Oportunidade não encontrada."
        )
