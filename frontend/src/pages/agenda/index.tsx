import { useEffect, useState } from 'react'
import { Box, Stack, Typography, Button } from '@mui/material'
import type { AgendaItem } from '../../types/agenda'
import  api  from '../../services/api'
import { AgendaCalendario } from './agendaCalendario'

const HORARIOS = [
  '08:00','08:30','09:00','09:30',
  '10:00','10:30','11:00','11:30',
  '13:00','13:30','14:00','14:30',
  '15:00','15:30','16:00','16:30'
]

export default function Agenda() {
  const [agendamentos, setAgendamentos] = useState<AgendaItem[]>([])

  useEffect(() => {
    api.get('/agenda')
      .then(res => setAgendamentos(res.data ?? []))
      .catch(() => setAgendamentos([]))
  }, [])

  function novoAgendamento(hora: string) {
    alert(`Novo agendamento às ${hora}`)
  }

  return (
    <Box p={2}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5">
          Agenda – Visual Calendário
        </Typography>

        <Button variant="contained">
          Novo Agendamento
        </Button>
      </Stack>

      <AgendaCalendario
        horarios={HORARIOS}
        agendamentos={agendamentos}
        onNovo={novoAgendamento}
      />
    </Box>
  )
}
