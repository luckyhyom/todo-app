import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoInput from './TodoInput'

describe('TodoInput', () => {
  it('입력 필드와 추가 버튼을 렌더링한다', () => {
    render(<TodoInput onAdd={() => {}} />)
    expect(screen.getByPlaceholderText('할 일을 입력하세요')).toBeInTheDocument()
    expect(screen.getByText('추가')).toBeInTheDocument()
  })

  it('텍스트 입력 후 폼 제출 시 onAdd가 호출된다', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByPlaceholderText('할 일을 입력하세요')
    await user.type(input, '새 할 일')
    await user.click(screen.getByText('추가'))

    expect(onAdd).toHaveBeenCalledWith('새 할 일', 'medium', null)
  })

  it('제출 후 입력 필드가 비워진다', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAdd={() => {}} />)

    const input = screen.getByPlaceholderText('할 일을 입력하세요')
    await user.type(input, '새 할 일')
    await user.click(screen.getByText('추가'))

    expect(input).toHaveValue('')
  })

  it('빈 문자열이나 공백만 입력하면 onAdd가 호출되지 않는다', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByText('추가'))
    expect(onAdd).not.toHaveBeenCalled()

    const input = screen.getByPlaceholderText('할 일을 입력하세요')
    await user.type(input, '   ')
    await user.click(screen.getByText('추가'))
    expect(onAdd).not.toHaveBeenCalled()
  })

  it('우선순위를 선택할 수 있다', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoInput onAdd={onAdd} />)

    await user.type(screen.getByPlaceholderText('할 일을 입력하세요'), '긴급')
    await user.selectOptions(screen.getByRole('combobox'), 'high')
    await user.click(screen.getByText('추가'))

    expect(onAdd).toHaveBeenCalledWith('긴급', 'high', null)
  })
})
