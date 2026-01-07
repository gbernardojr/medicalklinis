export interface AgendaItem {
  ag_codigo: number
  ag_data: string
  ag_hora: string

  medico_id: number
  medico_nome?: string

  paciente_id: number
  paciente: string

  ag_dsctipoconsulta: string

  ag_status: number   // 0 = marcado, 1 = atendido, 2 = cancelado
  ag_pago: number     // 0 = pendente, 1 = pago
}

