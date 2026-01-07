import { useEffect, useState } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import { AgendaGrid } from './agendaGrid'
import type { AgendaItem } from '../../types/agenda'
import api  from '../../services/api'

export default function Agenda() {
  const [agendamentos, setAgendamentos] = useState<AgendaItem[]>([])

  useEffect(() => {
    api.get('/agenda')
      .then(res => setAgendamentos(res.data ?? []))
      .catch(() => setAgendamentos([]))
  }, [])

  function novoAgendamento() {
    alert('Novo agendamento (modal será aberto)')
  }

  function liberarHorario(id: number) {
    alert(`Liberar horário ${id}`)
  }

  return (
    <Box p={2}>
      {/* CABEÇALHO */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5">
          Agenda de Consultas
        </Typography>

        <Button
          variant="contained"
          color="primary"
          onClick={novoAgendamento}
        >
          Novo Agendamento
        </Button>
      </Stack>

      {/* GRID */}
      <AgendaGrid
        rows={agendamentos}
        onLiberar={liberarHorario}
      />
    </Box>
  )
}
