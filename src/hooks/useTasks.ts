import { useEffect, useState } from 'react'
import type { Task } from '../types/task'

const STORAGE_KEY = 'simple-todo-tasks'

const isTaskArray = (value: unknown): value is Task[] => {
  return Array.isArray(value) && value.every((item) => (
    typeof item === 'object'
    && item !== null
    && 'id' in item && typeof item.id === 'string'
    && 'title' in item && typeof item.title === 'string'
    && 'completed' in item && typeof item.completed === 'boolean'
  ))
}

const readTasks = (): Task[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = saved ? JSON.parse(saved) : []
    return isTaskArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(readTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // The app remains usable when browser storage is unavailable.
    }
  }, [tasks])

  const addTask = (title: string) => {
    setTasks((current) => [...current, {
      id: crypto.randomUUID(),
      title,
      completed: false,
    }])
  }

  const toggleTask = (id: Task['id']) => {
    setTasks((current) => current.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )))
  }

  const deleteTask = (id: Task['id']) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return { tasks, addTask, toggleTask, deleteTask }
}
