import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TaskFilters } from './TaskFilters'

describe('TaskFilters', () => {
  it('reports the selected filter and displays the remaining count', () => {
    const onChange = vi.fn()
    render(<TaskFilters filter="all" remaining={3} onChange={onChange} />)

    fireEvent.click(screen.getByRole('button', { name: 'Активные' }))

    expect(onChange).toHaveBeenCalledWith('active')
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Все' })).toHaveAttribute('aria-pressed', 'true')
  })
})
