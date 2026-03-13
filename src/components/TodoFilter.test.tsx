import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoFilter from './TodoFilter'

describe('TodoFilter', () => {
  it('세 개의 필터 버튼을 렌더링한다', () => {
    render(<TodoFilter filter="all" onFilterChange={() => {}} />)
    expect(screen.getByText('전체')).toBeInTheDocument()
    expect(screen.getByText('미완료')).toBeInTheDocument()
    expect(screen.getByText('완료')).toBeInTheDocument()
  })

  it('현재 필터에 active 클래스가 적용된다', () => {
    render(<TodoFilter filter="completed" onFilterChange={() => {}} />)
    expect(screen.getByText('완료')).toHaveClass('active')
    expect(screen.getByText('전체')).not.toHaveClass('active')
  })

  it('필터 버튼 클릭 시 onFilterChange가 호출된다', async () => {
    const onFilterChange = vi.fn()
    const user = userEvent.setup()
    render(<TodoFilter filter="all" onFilterChange={onFilterChange} />)

    await user.click(screen.getByText('미완료'))
    expect(onFilterChange).toHaveBeenCalledWith('active')
  })
})
