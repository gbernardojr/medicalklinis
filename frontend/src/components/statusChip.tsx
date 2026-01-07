import { Chip } from '@mui/material'

export default function StatusChip({ label }: { label: string }) {
  return <Chip label={label} size="small" />
}
