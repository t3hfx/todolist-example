import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TaskItem } from './TaskItem'

const task = { id: 'task-1', title: 'Купить хлеб', completed: false }

describe('TaskItem', () => {
  it('calls the completion and deletion handlers', () => {
    const onToggle = vi.fn()
    const onDelete = vi.fn()
    render(
      <TaskItem
        task={task}
        index={0}
        isRemoving={false}
        onToggle={onToggle}
        onDelete={onDelete}
      />,
    )

    fireEvent.click(screen.getByRole('checkbox', { name: 'Отметить задачу «Купить хлеб» выполненной' }))
    fireEvent.click(screen.getByRole('button', { name: 'Удалить задачу «Купить хлеб»' }))

    expect(onToggle).toHaveBeenCalledWith('task-1')
    expect(onDelete).toHaveBeenCalledWith('task-1')
  })
})
