import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'
import { Button, Box } from '@mui/material'
import type { AgendaItem } from '../../types/agenda'


interface Props {
  rows?: AgendaItem[]
  onLiberar: (id: number) => void
}

export function AgendaGrid({ rows = [], onLiberar }: Props) {
  const colunas: GridColDef[] = [
    { field: 'ag_hora', headerName: 'Horário', width: 100 },
    { field: 'paciente', headerName: 'Paciente', flex: 1 },
    { field: 'ag_dsctipoconsulta', headerName: 'Tipo Consulta', flex: 1 },
    {
      field: 'ag_status',
      headerName: 'Status Atendimento',
      width: 160,
    },
    {
      field: 'ag_pago',
      headerName: 'Pagamento',
      width: 120,
    },
    {
      field: 'acoes',
      headerName: 'Ações',
      width: 160,
      renderCell: (params) => (
        <Button
          color="error"
          size="small"
          onClick={() => onLiberar(params.row.ag_codigo)}
        >
          Liberar
        </Button>
      ),
    },
  ]

  return (
    <Box sx={{ height: 500, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={colunas}
        getRowId={(row) => row.ag_codigo}
        pageSizeOptions={[10]}
        disableRowSelectionOnClick
      />
    </Box>
  )
}
