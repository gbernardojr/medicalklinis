from fastapi import APIRouter, Depends
from core.database import get_connection
from modules.agenda import service, schemas

router = APIRouter()

@router.get("/")
def listar_agenda(
    medico_id: int,
    data: str,
    paciente: str | None = None,
    conn=Depends(get_connection)
):
    return service.listar_agenda(conn, medico_id, data, paciente)


@router.post("/")
def criar_agendamento(
    dados: schemas.AgendamentoCreate,
    conn=Depends(get_connection)
):
    service.criar_agendamento(conn, dados)
    return {"message": "Agendamento criado com sucesso"}


@router.delete("/{agendamento_id}")
def liberar_horario(
    agendamento_id: int,
    conn=Depends(get_connection)
):
    service.liberar_horario(conn, agendamento_id)
    return {"message": "Horário liberado"}
