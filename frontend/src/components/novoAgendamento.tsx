import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material'
import { useState } from 'react'
import api from '../services/api'

interface Props {
  open: boolean
  onClose: () => void
  onSaved: () => void
}

export default function NovoAgendamento({ open, onClose, onSaved }: Props) {
  const [form, setForm] = useState({
    profissional_id: '',
    paciente_id: '',
    tipo_consulta_id: '',
    data: '',
    hora: '',
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function salvar() {
    await api.post('/agenda', form)
    onSaved()
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Novo Agendamento</DialogTitle>

      <DialogContent>
        <Grid container spacing={2} marginTop={1}>
          <Grid item xs={12}>
            <TextField
              label="Profissional"
              name="profissional_id"
              select
              fullWidth
              onChange={handleChange}
            >
              <MenuItem value="1">Dr. João</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Paciente"
              name="paciente_id"
              select
              fullWidth
              onChange={handleChange}
            >
              <MenuItem value="1">Maria Silva</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Data"
              type="date"
              name="data"
              InputLabelProps={{ shrink: true }}
              fullWidth
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Hora"
              type="time"
              name="hora"
              InputLabelProps={{ shrink: true }}
              fullWidth
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Tipo de Consulta"
              name="tipo_consulta_id"
              select
              fullWidth
              onChange={handleChange}
            >
              <MenuItem value="1">Consulta</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={salvar}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  )
}
