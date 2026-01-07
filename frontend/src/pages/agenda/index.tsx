import { useEffect, useState } from 'react'
import api from '../../services/api'
import AgendaFiltros from './agendaFiltros'
import AgendaGrid from './agendaGrid'
import type { AgendaItem } from '../../types/agenda'

export default function AgendaPage() {
  const [medicos, setMedicos] = useState([])
  const [agenda, setAgenda] = useState<AgendaItem[]>([])
  const [medicoId, setMedicoId] = useState('')
  const [data, setData] = useState('')
  const [paciente, setPaciente] = useState('')

  useEffect(() => {
    api.get('/medicos').then(r => setMedicos(r.data))
  }, [])

  const buscarAgenda = () => {
    api.get('/agenda', {
      params: { medico_id: medicoId, data, paciente },
    }).then(r => setAgenda(r.data))
  }

  const liberarHorario = (id: number) => {
    api.delete(`/agenda/${id}`).then(buscarAgenda)
  }

  return (
    <>
      <AgendaFiltros
        medicos={medicos}
        medicoId={medicoId}
        setMedicoId={setMedicoId}
        data={data}
        setData={setData}
        paciente={paciente}
        setPaciente={setPaciente}
        onBuscar={buscarAgenda}
      />
      <AgendaGrid agenda={agenda} onLiberar={liberarHorario} />
    </>
  )
}
