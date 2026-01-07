import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'

import { Button } from '@mui/material'
import type { AgendaItem } from '../../types/agenda'
import { statusAtendimento, statusPagamento } from '../../utils/status'

export default function AgendaGrid({
  agenda,
  onLiberar,
}: {
  agenda: AgendaItem[]
  onLiberar: (id: number) => void
}) {
  const colunas: GridColDef[] = [
  { field: 'ag_hora', headerName: 'Horário', width: 100 },
  { field: 'paciente', headerName: 'Paciente', flex: 1 },
  { field: 'ag_dsctipoconsulta', headerName: 'Tipo Consulta', flex: 1 },
  {
    field: 'ag_status',
    headerName: 'Status Atendimento',
    width: 160,
    valueGetter: (params) =>
      statusAtendimento[params.value as number],
  },
  {
    field: 'ag_pago',
    headerName: 'Pagamento',
    width: 120,
    valueGetter: (params) =>
      statusPagamento(params.value as number),
  },
  {
    field: 'acoes',
    headerName: 'Ações',
    width: 160,
    renderCell: (params) => (
      <Button
        color="error"
        onClick={() => onLiberar(params.row.ag_codigo)}
      >
        Liberar
      </Button>
    ),
  },
]


  return (
    <DataGrid
      autoHeight
      rows={agenda}
      columns={colunas}
      getRowId={row => row.ag_codigo}
    />
  )
}
