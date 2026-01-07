import { Grid, TextField, Button } from '@mui/material'

interface Props {
  onNovo: () => void
}

export default function AgendaFiltros({ onNovo }: Props) {
  return (
    <Grid container spacing={2} padding={2}>
      <Grid item xs={3}>
        <TextField label="Profissional" fullWidth />
      </Grid>

      <Grid item xs={3}>
        <TextField
          type="date"
          label="Data"
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
      </Grid>

      <Grid item xs={4}>
        <TextField label="Buscar paciente" fullWidth />
      </Grid>

      <Grid item xs={2} display="flex" alignItems="center" gap={1}>
        <Button
          variant="contained"
          color="primary"
          onClick={onNovo}
          fullWidth
        >
          Novo Agendamento
        </Button>
      </Grid>
    </Grid>
  )
}
