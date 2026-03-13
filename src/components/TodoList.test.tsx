import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TodoList from './TodoList'
import type { Todo } from '../types'

const noop = () => {}

describe('TodoList', () => {
  it('할 일이 없으면 빈 메시지를 표시한다', () => {
    render(<TodoList todos={[]} onToggle={noop} onDelete={noop} onEdit={noop} onReorder={noop} />)
    expect(screen.getByText('할 일이 없습니다.')).toBeInTheDocument()
  })

  it('할 일 목록을 렌더링한다', () => {
    const todos: Todo[] = [
      { id: 1, text: '첫 번째', completed: false, priority: 'high', dueDate: null, tags: [] },
      { id: 2, text: '두 번째', completed: true, priority: 'low', dueDate: null, tags: [] },
    ]
    render(<TodoList todos={todos} onToggle={noop} onDelete={noop} onEdit={noop} onReorder={noop} />)

    expect(screen.getByText('첫 번째')).toBeInTheDocument()
    expect(screen.getByText('두 번째')).toBeInTheDocument()
  })
})
