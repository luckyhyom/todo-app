function TodoFilter({ filter, onFilterChange }) {
  const filters = [
    { key: 'all', label: '전체' },
    { key: 'active', label: '미완료' },
    { key: 'completed', label: '완료' },
  ]

  return (
    <div className="todo-filter">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          className={filter === key ? 'active' : ''}
          onClick={() => onFilterChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default TodoFilter
