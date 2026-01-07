from sqlalchemy import text
from datetime import date

def efetuar_pagamento(conn, agendamento_id, valor, forma_pagto):
    sql_caixa = """
    INSERT INTO caixa (data, descricao, valor, forma_pagto)
    VALUES (:data, 'Consulta médica', :valor, :forma)
    """

    sql_agenda = """
    UPDATE agenda
    SET ag_pago = 1
    WHERE ag_codigo = :id
    """

    conn.execute(text(sql_caixa), {
        "data": date.today(),
        "valor": valor,
        "forma": forma_pagto
    })

    conn.execute(text(sql_agenda), {"id": agendamento_id})
    conn.commit()
