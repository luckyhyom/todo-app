import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App 통합 테스트', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('할 일을 추가할 수 있다', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText('할 일을 입력하세요')
    await user.type(input, '장보기')
    await user.click(screen.getByText('추가'))

    expect(screen.getByText('장보기')).toBeInTheDocument()
  })

  it('할 일을 완료 토글할 수 있다', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('할 일을 입력하세요'), '운동하기')
    await user.click(screen.getByText('추가'))

    const checkbox = screen.getByRole('checkbox')
    await user.click(checkbox)
    expect(checkbox).toBeChecked()

    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('할 일을 삭제할 수 있다', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('할 일을 입력하세요'), '삭제할 일')
    await user.click(screen.getByText('추가'))
    expect(screen.getByText('삭제할 일')).toBeInTheDocument()

    await user.click(screen.getByText('삭제'))
    expect(screen.queryByText('삭제할 일')).not.toBeInTheDocument()
  })

  it('필터가 동작한다', async () => {
    const user = userEvent.setup()
    render(<App />)

    // 두 개 추가
    const input = screen.getByPlaceholderText('할 일을 입력하세요')
    await user.type(input, '할 일 A')
    await user.click(screen.getByText('추가'))
    await user.type(input, '할 일 B')
    await user.click(screen.getByText('추가'))

    // A를 완료
    const checkboxes = screen.getAllByRole('checkbox')
    await user.click(checkboxes[0])

    // 미완료 필터
    await user.click(screen.getByText('미완료'))
    expect(screen.queryByText('할 일 A')).not.toBeInTheDocument()
    expect(screen.getByText('할 일 B')).toBeInTheDocument()

    // 완료 필터
    await user.click(screen.getByText('완료'))
    expect(screen.getByText('할 일 A')).toBeInTheDocument()
    expect(screen.queryByText('할 일 B')).not.toBeInTheDocument()

    // 전체 필터
    await user.click(screen.getByText('전체'))
    expect(screen.getByText('할 일 A')).toBeInTheDocument()
    expect(screen.getByText('할 일 B')).toBeInTheDocument()
  })

  it('localStorage에 데이터가 저장된다', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('할 일을 입력하세요'), '저장 테스트')
    await user.click(screen.getByText('추가'))

    const stored = JSON.parse(localStorage.getItem('todos'))
    expect(stored).toHaveLength(1)
    expect(stored[0].text).toBe('저장 테스트')
  })

  it('localStorage에서 데이터를 불러온다', () => {
    localStorage.setItem(
      'todos',
      JSON.stringify([{ id: 1, text: '저장된 할 일', completed: false }])
    )
    render(<App />)
    expect(screen.getByText('저장된 할 일')).toBeInTheDocument()
  })
})
