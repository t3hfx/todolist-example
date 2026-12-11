import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTasks } from './useTasks'

const STORAGE_KEY = 'simple-todo-tasks'

describe('useTasks', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads tasks from localStorage and persists changes', async () => {
    const savedTasks = [{ id: 'task-1', title: 'Купить хлеб', completed: false }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTasks))
    const { result } = renderHook(() => useTasks())

    expect(result.current.tasks).toEqual(savedTasks)

    act(() => result.current.toggleTask('task-1'))
    expect(result.current.tasks[0].completed).toBe(true)
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')[0].completed).toBe(true)
    })

    act(() => result.current.deleteTask('task-1'))
    expect(result.current.tasks).toEqual([])
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')).toEqual([])
    })
  })

  it('adds a new incomplete task', () => {
    vi.stubGlobal('crypto', { randomUUID: () => 'task-new' })
    const { result } = renderHook(() => useTasks())

    act(() => result.current.addTask('Прочитать книгу'))

    expect(result.current.tasks).toEqual([
      { id: 'task-new', title: 'Прочитать книгу', completed: false },
    ])
  })

  it('ignores malformed data in localStorage', () => {
    localStorage.setItem(STORAGE_KEY, '{broken json')
    const { result } = renderHook(() => useTasks())

    expect(result.current.tasks).toEqual([])
  })
})
