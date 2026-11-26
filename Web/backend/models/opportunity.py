from typing import Literal
from pydantic import BaseModel, Field

class OpportunityCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    category: Literal['Educação', 'Inclusão digital', 'Comunidade', 'Acessibilidade']
    description: str = Field(min_length=5, max_length=500)

opportunities = [
 {'id':1,'name':'Cursos de tecnologia gratuitos','category':'Educação','description':'Encontre cursos introdutórios de informática, programação e ferramentas digitais.'},
 {'id':2,'name':'Apoio para acesso digital','category':'Inclusão digital','description':'Iniciativas comunitárias que ajudam pessoas a utilizar serviços e recursos digitais.'},
 {'id':3,'name':'Rede de troca de conhecimentos','category':'Comunidade','description':'Espaço para compartilhar habilidades e conhecimentos colaborativamente.'},
 {'id':4,'name':'Materiais acessíveis','category':'Acessibilidade','description':'Sugestões e recursos que promovem acesso à informação.'}
]
next_opportunity_id = 5
