import { useState, type FormEvent } from 'react'
import { Button, Paper, TextField } from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'

interface TaskFormProps {
  onAdd: (title: string) => void
}

export const TaskForm = ({ onAdd }: TaskFormProps) => {
  const [text, setText] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = text.trim()
    if (!title) return
    onAdd(title)
    setText('')
  }

  return (
    <Paper component="form" elevation={0} className="task-form" onSubmit={handleSubmit}>
      <TextField
        fullWidth
        variant="standard"
        placeholder="Что нужно сделать?"
        value={text}
        onChange={(event) => setText(event.target.value)}
        slotProps={{
          input: { disableUnderline: true },
          htmlInput: { 'aria-label': 'Новая задача', maxLength: 160 },
        }}
      />
      <Button type="submit" variant="contained" className="add-button" aria-label="Добавить задачу" disabled={!text.trim()}>
        <AddRoundedIcon />
        <span>Добавить</span>
      </Button>
    </Paper>
  )
}
