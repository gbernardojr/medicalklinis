from fastapi import FastAPI
from modules.agenda.routes import router as agenda_router
from modules.medicos.routes import router as medicos_router
from modules.pacientes.routes import router as pacientes_router
from modules.pagamentos.routes import router as pagamentos_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Sistema de Agenda Médica")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(agenda_router, prefix="/agenda", tags=["Agenda"])
app.include_router(medicos_router, prefix="/medicos", tags=["Médicos"])
app.include_router(pacientes_router, prefix="/pacientes", tags=["Pacientes"])
app.include_router(pagamentos_router, prefix="/pagamentos", tags=["Pagamentos"])
