from fastapi import HTTPException
from backend.models import opportunity
from backend.models.opportunity import OpportunityCreate
def list_all(): return opportunity.opportunities
def create(payload:OpportunityCreate):
    item=payload.model_dump(); item['id']=opportunity.next_opportunity_id; opportunity.next_opportunity_id+=1
    opportunity.opportunities.append(item); return item
def delete(opportunity_id:int):
    for index,item in enumerate(opportunity.opportunities):
        if item['id']==opportunity_id: opportunity.opportunities.pop(index); return
    raise HTTPException(404,'Oportunidade não encontrada')
