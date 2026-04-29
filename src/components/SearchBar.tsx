import { TextField } from '@mui/material'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <TextField
      fullWidth
      label="Search photos"
      placeholder="Type a keyword, e.g. red"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
