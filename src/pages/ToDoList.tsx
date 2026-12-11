import { useMemo, useState } from 'react'
import { AppHeader } from '../components/AppHeader'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import type { Task, TaskFilter } from '../types/task'

const ToDoList = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks()
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [removingIds, setRemovingIds] = useState<Set<Task['id']>>(() => new Set())

  const remaining = tasks.filter((task) => !task.completed).length
  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  }), [filter, tasks])

  const handleDelete = (id: Task['id']) => {
    if (removingIds.has(id)) return
    setRemovingIds((current) => new Set(current).add(id))
    window.setTimeout(() => {
      deleteTask(id)
      setRemovingIds((current) => {
        const next = new Set(current)
        next.delete(id)
        return next
      })
    }, 220)
  }

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <section className="todo-app" aria-labelledby="page-title">
        <AppHeader />
        <TaskForm onAdd={addTask} />
        <TaskFilters filter={filter} remaining={remaining} onChange={setFilter} />
        <TaskList
          tasks={visibleTasks}
          filter={filter}
          totalTasks={tasks.length}
          removingIds={removingIds}
          onToggle={toggleTask}
          onDelete={handleDelete}
        />
      </section>
    </main>
  )
}

export default ToDoList
