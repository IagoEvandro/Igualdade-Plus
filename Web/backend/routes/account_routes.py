from fastapi import APIRouter
from backend.controllers import account_controller as controller
from backend.models.account import AccountCreate, AccountUpdate, AccountPublic
router=APIRouter(prefix='/api/accounts',tags=['Contas'])
@router.post('',response_model=AccountPublic,status_code=201)
def create(payload:AccountCreate): return controller.create(payload)
@router.get('',response_model=list[AccountPublic])
def list_all(): return controller.list_all()
@router.get('/{account_id}',response_model=AccountPublic)
def get(account_id:int): return controller.get(account_id)
@router.patch('/{account_id}',response_model=AccountPublic)
def update(account_id:int,payload:AccountUpdate): return controller.update(account_id,payload)
@router.delete('/{account_id}',status_code=204)
def delete(account_id:int): controller.delete(account_id)
