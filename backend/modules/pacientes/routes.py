from fastapi import APIRouter, Depends
from sqlalchemy import text
from core.database import get_connection

router = APIRouter()

@router.get("/buscar")
def buscar_paciente(nome: str, conn=Depends(get_connection)):
    sql = """
    SELECT id, nome, cpf
    FROM pacientes
    WHERE nome LIKE :nome
    ORDER BY nome
    """
    result = conn.execute(text(sql), {"nome": f"%{nome}%"})
    return result.mappings().all()
