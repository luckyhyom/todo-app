import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from './TodoItem'

const baseTodo = { id: 1, text: '테스트 할 일', completed: false }

describe('TodoItem', () => {
  it('할 일 텍스트를 표시한다', () => {
    render(<TodoItem todo={baseTodo} onToggle={() => {}} onDelete={() => {}} />)
    expect(screen.getByText('테스트 할 일')).toBeInTheDocument()
  })

  it('체크박스 클릭 시 onToggle이 호출된다', async () => {
    const onToggle = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={() => {}} />)

    await user.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1)
  })

  it('삭제 버튼 클릭 시 onDelete가 호출된다', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={() => {}} onDelete={onDelete} />)

    await user.click(screen.getByText('삭제'))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('완료된 할 일은 completed 클래스를 가진다', () => {
    const completedTodo = { ...baseTodo, completed: true }
    const { container } = render(
      <TodoItem todo={completedTodo} onToggle={() => {}} onDelete={() => {}} />
    )
    expect(container.querySelector('.todo-item')).toHaveClass('completed')
  })
})
