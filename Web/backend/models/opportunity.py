
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class OpportunityCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=2, max_length=80)

    category: Literal[
        "Educação",
        "Inclusão digital",
        "Comunidade",
        "Acessibilidade"
    ]

    description: str = Field(min_length=5, max_length=500)
