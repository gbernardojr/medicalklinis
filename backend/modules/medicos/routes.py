from fastapi import APIRouter, Depends
from sqlalchemy import text
from core.database import get_connection

router = APIRouter()

@router.get("/")
def listar_medicos(conn=Depends(get_connection)):
    sql = """
    SELECT cod_medico AS id, nome
    FROM medicos
    WHERE ativo = 1
    ORDER BY nome
    """
    result = conn.execute(text(sql))
    return result.mappings().all()
