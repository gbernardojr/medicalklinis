from fastapi import APIRouter, Depends
from pydantic import BaseModel
from core.database import get_connection
from modules.pagamentos.service import efetuar_pagamento

router = APIRouter()

class Pagamento(BaseModel):
    agendamento_id: int
    valor: float
    forma_pagto: int

@router.post("/")
def pagar(dados: Pagamento, conn=Depends(get_connection)):
    efetuar_pagamento(conn, dados.agendamento_id, dados.valor, dados.forma_pagto)
    return {"message": "Pagamento efetuado com sucesso"}
