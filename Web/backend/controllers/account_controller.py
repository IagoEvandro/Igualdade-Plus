from fastapi import HTTPException
from pwdlib import PasswordHash
from backend.models.account import accounts, email_index, AccountCreate, AccountUpdate
hasher = PasswordHash.recommended()

def create(payload: AccountCreate):
    global next_id
    email = str(payload.email).lower()
    if email in email_index: raise HTTPException(409, 'Email já cadastrado')
    # Incremento controlado no próprio módulo de modelo para o protótipo.
    from backend.models import account
    account_id = account.next_account_id; account.next_account_id += 1
    item={'id':account_id,'name':payload.name.strip(),'email':email,'password_hash':hasher.hash(payload.password)}
    accounts[account_id]=item; email_index[email]=account_id
    return item
def list_all(): return list(accounts.values())
def get(account_id:int):
    item=accounts.get(account_id)
    if not item: raise HTTPException(404,'Conta não encontrada')
    return item
def update(account_id:int,payload:AccountUpdate):
    item=get(account_id); data=payload.model_dump(exclude_unset=True)
    if data.get('email') is not None:
        email=str(data['email']).lower()
        if email!=item['email'] and email in email_index: raise HTTPException(409,'Email já cadastrado')
        email_index.pop(item['email'],None); item['email']=email; email_index[email]=account_id
    if data.get('name') is not None: item['name']=data['name'].strip()
    if data.get('password') is not None: item['password_hash']=hasher.hash(data['password'])
    return item
def delete(account_id:int):
    item=accounts.pop(account_id,None)
    if not item: raise HTTPException(404,'Conta não encontrada')
    email_index.pop(item['email'],None)
