import type { TaskFilter } from '../types/task'

interface TaskFiltersProps {
  filter: TaskFilter
  remaining: number
  onChange: (filter: TaskFilter) => void
}

const filters: Array<{ value: TaskFilter; label: string }> = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Готово' },
]

const pluralizeTasks = (count: number) => {
  const remainder100 = count % 100
  const remainder10 = count % 10
  if (remainder100 >= 11 && remainder100 <= 14) return 'задач'
  if (remainder10 === 1) return 'задача'
  if (remainder10 >= 2 && remainder10 <= 4) return 'задачи'
  return 'задач'
}

export const TaskFilters = ({ filter, remaining, onChange }: TaskFiltersProps) => {
  return (
    <div className="list-toolbar">
      <div className="task-count"><strong>{remaining}</strong> {pluralizeTasks(remaining)} осталось</div>
      <nav className="filters" aria-label="Фильтр задач">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'filter active-filter' : 'filter'}
            onClick={() => onChange(value)}
            aria-pressed={filter === value}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
