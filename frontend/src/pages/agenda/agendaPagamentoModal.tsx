import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from '@mui/material'
import { useState } from 'react'
import api from '../../services/api'

interface Props {
  open: boolean
  agendamentoId: number
  onClose: () => void
}

export function AgendaPagamentoModal({
  open,
  agendamentoId,
  onClose,
}: Props) {
  const [valor, setValor] = useState('')
  const [formaPagamento, setFormaPagamento] = useState('DINHEIRO')

  async function confirmarPagamento() {
    await api.post('/pagamentos', {
      agendamento_id: agendamentoId,
      valor: Number(valor),
      forma_pagamento: formaPagamento,
    })

    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Pagamento</DialogTitle>

      <DialogContent>
        <Grid container spacing={2} marginTop={1}>
          <Grid item xs={12}>
            <TextField
              label="Valor"
              type="number"
              fullWidth
              value={valor}
              onChange={(e) => setValor(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Forma de Pagamento"
              select
              fullWidth
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value)}
            >
              <option value="DINHEIRO">Dinheiro</option>
              <option value="CARTAO">Cartão</option>
              <option value="PIX">PIX</option>
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={confirmarPagamento}
          disabled={!valor}
        >
          Confirmar Pagamento
        </Button>
      </DialogActions>
    </Dialog>
  )
}
