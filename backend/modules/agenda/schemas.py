from pydantic import BaseModel
from datetime import date

class AgendaFiltro(BaseModel):
    medico_id: int
    data: date
    paciente: str | None = None

class AgendamentoCreate(BaseModel):
    medico_id: int
    paciente_id: int
    data: date
    hora: str
    tipo_consulta: int
    observacao: str | None = None
