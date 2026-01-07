import { useEffect, useState } from 'react'
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef } from '@mui/x-data-grid'

import api from '../services/api'
import type { AgendaItem } from '../types/agenda'

const statusAtendimento: Record<number, string> = {
  0: 'Agendado',
  1: 'Atendido',
  2: 'Cancelado',
}

function statusPagamento(pago: boolean) {
  return pago ? 'Pago' : 'Pendente'
}

export default function Agenda() {
  const [profissional, setProfissional] = useState('')
  const [data, setData] = useState('')
  const [busca, setBusca] = useState('')
  const [agenda, setAgenda] = useState<AgendaItem[]>([])

  useEffect(() => {
    carregarAgenda()
  }, [])

  async function carregarAgenda() {
    const response = await api.get('/agenda')
    setAgenda(response.data)
  }

  async function onLiberar(id: number) {
    await api.delete(`/agenda/${id}`)
    carregarAgenda()
  }

  const colunas: GridColDef[] = [
    { field: 'ag_hora', headerName: 'Horário', width: 100 },
    { field: 'paciente', headerName: 'Paciente', flex: 1 },
    { field: 'ag_dsctipoconsulta', headerName: 'Tipo Consulta', flex: 1 },
    {
      field: 'ag_status',
      headerName: 'Status Atendimento',
      width: 160,
      valueGetter: ({ value }) => statusAtendimento[value],
    },
    {
      field: 'ag_pago',
      headerName: 'Pagamento',
      width: 120,
      valueGetter: ({ value }) => statusPagamento(value),
    },
    {
      field: 'acoes',
      headerName: 'Ações',
      width: 160,
      renderCell: (params) => (
        <Button
          color="error"
          variant="contained"
          onClick={() => onLiberar(params.row.ag_codigo)}
        >
          Liberar
        </Button>
      ),
    },
  ]

  return (
    <Grid container spacing={2} padding={2}>
      <Grid item xs={12}>
        <Typography variant="h5">Agenda de Consultas</Typography>
      </Grid>

      <Grid item xs={3}>
        <TextField
          select
          label="Profissional"
          fullWidth
          value={profissional}
          onChange={(e) => setProfissional(e.target.value)}
        >
          <MenuItem value="">Todos</MenuItem>
        </TextField>
      </Grid>

      <Grid item xs={3}>
        <TextField
          type="date"
          label="Data"
          InputLabelProps={{ shrink: true }}
          fullWidth
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
      </Grid>

      <Grid item xs={4}>
        <TextField
          label="Buscar paciente"
          fullWidth
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </Grid>

      <Grid item xs={2}>
        <Button
          variant="contained"
          fullWidth
          onClick={carregarAgenda}
        >
          Buscar
        </Button>
      </Grid>

      <Grid item xs={12} style={{ height: 450 }}>
        <DataGrid
          rows={agenda}
          columns={colunas}
          getRowId={(row) => row.ag_codigo}
          pageSizeOptions={[10]}
        />
      </Grid>
    </Grid>
  )
}
