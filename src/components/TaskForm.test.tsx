import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TaskForm } from './TaskForm'

describe('TaskForm', () => {
  it('adds a trimmed task and clears the input', () => {
    const onAdd = vi.fn()
    render(<TaskForm onAdd={onAdd} />)

    const input = screen.getByRole('textbox', { name: 'Новая задача' })
    fireEvent.change(input, { target: { value: '  Позвонить маме  ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Добавить задачу' }))

    expect(onAdd).toHaveBeenCalledWith('Позвонить маме')
    expect(input).toHaveValue('')
  })

  it('does not submit an empty task', () => {
    const onAdd = vi.fn()
    render(<TaskForm onAdd={onAdd} />)

    expect(screen.getByRole('button', { name: 'Добавить задачу' })).toBeDisabled()
    expect(onAdd).not.toHaveBeenCalled()
  })
})
