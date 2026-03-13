import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from './TodoItem'
import type { Todo } from '../types'

const baseTodo: Todo = { id: 1, text: '테스트 할 일', completed: false, priority: 'medium', dueDate: null, tags: [] }
const noop = () => {}

describe('TodoItem', () => {
  it('할 일 텍스트를 표시한다', () => {
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={noop} />)
    expect(screen.getByText('테스트 할 일')).toBeInTheDocument()
  })

  it('우선순위를 표시한다', () => {
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={noop} />)
    expect(screen.getByText('보통')).toBeInTheDocument()
  })

  it('높은 우선순위를 표시한다', () => {
    const highTodo = { ...baseTodo, priority: 'high' as const }
    render(<TodoItem todo={highTodo} onToggle={noop} onDelete={noop} onEdit={noop} />)
    expect(screen.getByText('높음')).toBeInTheDocument()
  })

  it('마감일을 표시한다', () => {
    const todoWithDate = { ...baseTodo, dueDate: '2026-12-31' }
    render(<TodoItem todo={todoWithDate} onToggle={noop} onDelete={noop} onEdit={noop} />)
    expect(screen.getByText('2026-12-31')).toBeInTheDocument()
  })

  it('태그를 표시한다', () => {
    const todoWithTags = { ...baseTodo, tags: ['업무', '긴급'] }
    render(<TodoItem todo={todoWithTags} onToggle={noop} onDelete={noop} onEdit={noop} />)
    expect(screen.getByText('업무')).toBeInTheDocument()
    expect(screen.getByText('긴급')).toBeInTheDocument()
  })

  it('체크박스 클릭 시 onToggle이 호출된다', async () => {
    const onToggle = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={noop} onEdit={noop} />)

    await user.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1)
  })

  it('삭제 버튼 클릭 시 onDelete가 호출된다', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={onDelete} onEdit={noop} />)

    await user.click(screen.getByText('삭제'))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('완료된 할 일은 completed 클래스를 가진다', () => {
    const completedTodo = { ...baseTodo, completed: true }
    const { container } = render(
      <TodoItem todo={completedTodo} onToggle={noop} onDelete={noop} onEdit={noop} />
    )
    expect(container.querySelector('.todo-item')).toHaveClass('completed')
  })

  it('수정 버튼 클릭 시 편집 모드로 전환된다', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={noop} />)

    await user.click(screen.getByText('수정'))
    expect(screen.getByDisplayValue('테스트 할 일')).toBeInTheDocument()
  })

  it('편집 후 저장하면 onEdit이 호출된다', async () => {
    const onEdit = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={onEdit} />)

    await user.click(screen.getByText('수정'))
    const input = screen.getByDisplayValue('테스트 할 일')
    await user.clear(input)
    await user.type(input, '수정된 할 일')
    await user.click(screen.getByText('저장'))

    expect(onEdit).toHaveBeenCalledWith(1, { text: '수정된 할 일' })
  })

  it('취소 버튼 클릭 시 편집 모드가 종료된다', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={noop} />)

    await user.click(screen.getByText('수정'))
    await user.click(screen.getByText('취소'))

    expect(screen.getByText('테스트 할 일')).toBeInTheDocument()
    expect(screen.queryByDisplayValue('테스트 할 일')).not.toBeInTheDocument()
  })

  it('태그를 추가할 수 있다', async () => {
    const onEdit = vi.fn()
    const user = userEvent.setup()
    render(<TodoItem todo={baseTodo} onToggle={noop} onDelete={noop} onEdit={onEdit} />)

    const tagInput = screen.getByPlaceholderText('태그 추가')
    await user.type(tagInput, '새태그{Enter}')

    expect(onEdit).toHaveBeenCalledWith(1, { tags: ['새태그'] })
  })
})
