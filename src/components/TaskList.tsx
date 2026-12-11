import type { Task, TaskFilter } from '../types/task'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  filter: TaskFilter
  totalTasks: number
  removingIds: ReadonlySet<Task['id']>
  onToggle: (id: Task['id']) => void
  onDelete: (id: Task['id']) => void
}

const EmptyState = ({ filter, totalTasks }: Pick<TaskListProps, 'filter' | 'totalTasks'>) => {
  const title = totalTasks === 0
    ? 'Пока здесь пусто'
    : filter === 'active'
      ? 'Все задачи выполнены'
      : 'Выполненных задач пока нет'
  const description = totalTasks === 0
    ? 'Добавьте первую задачу — и начнём.'
    : 'Добавьте задачу или выберите другой фильтр.'

  return (
    <div className="empty-state">
      <div className="empty-icon">{filter === 'completed' ? '✓' : '✦'}</div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export const TaskList = ({ tasks, filter, totalTasks, removingIds, onToggle, onDelete }: TaskListProps) => {
  return (
    <div className="task-list" aria-live="polite">
      {tasks.length > 0 ? tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          index={index}
          isRemoving={removingIds.has(task.id)}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      )) : (
        <EmptyState filter={filter} totalTasks={totalTasks} />
      )}
    </div>
  )
}
