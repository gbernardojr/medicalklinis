import { Grid, TextField, MenuItem, Button } from '@mui/material'

export default function AgendaFiltros({
  medicos,
  medicoId,
  setMedicoId,
  data,
  setData,
  paciente,
  setPaciente,
  onBuscar,
}: any) {
  return (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      <Grid item xs={3}>
        <TextField select label="Profissional" fullWidth value={medicoId}
          onChange={e => setMedicoId(e.target.value)}>
          {medicos.map((m: any) => (
            <MenuItem key={m.id} value={m.id}>{m.nome}</MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid item xs={3}>
        <TextField type="date" label="Data" fullWidth
          InputLabelProps={{ shrink: true }}
          value={data} onChange={e => setData(e.target.value)} />
      </Grid>

      <Grid item xs={4}>
        <TextField label="Buscar paciente" fullWidth
          value={paciente} onChange={e => setPaciente(e.target.value)} />
      </Grid>

      <Grid item xs={2}>
        <Button fullWidth variant="contained" onClick={onBuscar}>
          Buscar
        </Button>
      </Grid>
    </Grid>
  )
}
