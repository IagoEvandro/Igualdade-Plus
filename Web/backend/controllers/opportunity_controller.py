from backend.models.opportunity_model import (
    get_all_opportunities,
    create_opportunity
)

def list_opportunities():
    return get_all_opportunities()


def register_opportunity(data):
    return create_opportunity(
        data.title,
        data.description,
        data.category,
        data.location
    )