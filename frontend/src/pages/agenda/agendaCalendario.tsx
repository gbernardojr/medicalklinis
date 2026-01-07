import { Stack, Paper, Typography, Button, Box } from '@mui/material'
import type { AgendaItem } from '../../types/agenda'

interface Props {
  horarios: string[]
  agendamentos: AgendaItem[]
  onNovo: (hora: string) => void
}

export function AgendaCalendario({ horarios, agendamentos, onNovo }: Props) {
  function encontrarAgendamento(hora: string) {
    return agendamentos.find(a => a.ag_hora === hora)
  }

  return (
    <Stack spacing={1}>
      {horarios.map(hora => {
        const ag = encontrarAgendamento(hora)

        return (
          <Paper
            key={hora}
            variant="outlined"
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Typography width={80}>{hora}</Typography>

            {ag ? (
              <Box>
                <Typography fontWeight="bold">
                  {ag.paciente}
                </Typography>
                <Typography variant="body2">
                  {ag.ag_dsctipoconsulta}
                </Typography>
              </Box>
            ) : (
              <Typography color="text.secondary">
                Horário livre
              </Typography>
            )}

            <Box>
              {ag ? (
                <Typography
                  color={ag.ag_pago ? 'success.main' : 'warning.main'}
                >
                  {ag.ag_pago ? 'Pago' : 'Pendente'}
                </Typography>
              ) : (
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => onNovo(hora)}
                >
                  +
                </Button>
              )}
            </Box>
          </Paper>
        )
      })}
    </Stack>
  )
}
