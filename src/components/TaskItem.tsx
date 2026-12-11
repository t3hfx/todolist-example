import { Checkbox, IconButton, Paper } from '@mui/material'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import type { Task } from '../types/task'

interface TaskItemProps {
  task: Task
  index: number
  isRemoving: boolean
  onToggle: (id: Task['id']) => void
  onDelete: (id: Task['id']) => void
}

export const TaskItem = ({ task, index, isRemoving, onToggle, onDelete }: TaskItemProps) => {
  const className = [
    'task-row',
    task.completed && 'is-completed',
    isRemoving && 'is-removing',
  ].filter(Boolean).join(' ')

  return (
    <Paper
      elevation={0}
      className={className}
      style={{ animationDelay: `${index * 35}ms` }}
    >
      <Checkbox
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        icon={<span className="check-circle" />}
        checkedIcon={<span className="check-circle checked-circle"><CheckRoundedIcon /></span>}
        slotProps={{
          input: {
            'aria-label': task.completed
              ? `Вернуть задачу «${task.title}» в активные`
              : `Отметить задачу «${task.title}» выполненной`,
          },
        }}
      />
      <span className="task-title">{task.title}</span>
      <IconButton className="delete-button" onClick={() => onDelete(task.id)} aria-label={`Удалить задачу «${task.title}»`}>
        <DeleteOutlineRoundedIcon />
      </IconButton>
    </Paper>
  )
}
