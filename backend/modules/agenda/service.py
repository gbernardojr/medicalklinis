from sqlalchemy import text

def listar_agenda(conn, medico_id, data, paciente=None):
    sql = """
    SELECT
        ag_codigo,
        ag_hora,
        ag_nome AS paciente,
        ag_dsctipoconsulta,
        ag_status,
        ag_pago
    FROM agenda
    WHERE ag_codmedico = :medico
      AND ag_data = :data
    """

    if paciente:
        sql += " AND ag_nome LIKE :paciente"

    sql += " ORDER BY ag_hora"

    params = {
        "medico": medico_id,
        "data": data,
    }

    if paciente:
        params["paciente"] = f"%{paciente}%"

    result = conn.execute(text(sql), params)
    return result.mappings().all()


def criar_agendamento(conn, dados):
    sql = """
    INSERT INTO agenda (
        ag_codmedico, ag_codpaciente, ag_data, ag_hora,
        ag_tipoconsulta, ag_dsctipoconsulta,
        ag_status, ag_pago, ag_obs, ag_nome
    )
    SELECT
        :medico,
        :paciente,
        :data,
        :hora,
        :tipo,
        tc.descricao,
        1,
        0,
        :obs,
        p.nome
    FROM pacientes p, tipo_consulta tc
    WHERE p.id = :paciente
      AND tc.id = :tipo
    """

    conn.execute(text(sql), {
        "medico": dados.medico_id,
        "paciente": dados.paciente_id,
        "data": dados.data,
        "hora": dados.hora,
        "tipo": dados.tipo_consulta,
        "obs": dados.observacao
    })
    conn.commit()


def liberar_horario(conn, agendamento_id):
    sql = """
    UPDATE agenda
    SET
        ag_codpaciente = NULL,
        ag_nome = NULL,
        ag_status = 0,
        ag_pago = 0,
        ag_obs = NULL
    WHERE ag_codigo = :id
    """
    conn.execute(text(sql), {"id": agendamento_id})
    conn.commit()
