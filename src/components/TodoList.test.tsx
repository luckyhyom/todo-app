import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TodoList from './TodoList'

describe('TodoList', () => {
  it('할 일이 없으면 빈 메시지를 표시한다', () => {
    render(<TodoList todos={[]} onToggle={() => {}} onDelete={() => {}} onEdit={() => {}} />)
    expect(screen.getByText('할 일이 없습니다.')).toBeInTheDocument()
  })

  it('할 일 목록을 렌더링한다', () => {
    const todos = [
      { id: 1, text: '첫 번째', completed: false },
      { id: 2, text: '두 번째', completed: true },
    ]
    render(<TodoList todos={todos} onToggle={() => {}} onDelete={() => {}} onEdit={() => {}} />)

    expect(screen.getByText('첫 번째')).toBeInTheDocument()
    expect(screen.getByText('두 번째')).toBeInTheDocument()
  })
})
