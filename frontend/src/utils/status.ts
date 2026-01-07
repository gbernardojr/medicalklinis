export const statusAtendimento = [
  'Livre',
  'Agendado',
  'Em Atendimento',
  'Finalizado',
  'Cancelado',
  'Faltou',
]

export const statusPagamento = (pago: number) =>
  pago ? 'Pago' : 'Pendente'
