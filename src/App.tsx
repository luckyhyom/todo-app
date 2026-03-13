import { useState, useEffect } from 'react'
import type { Todo, FilterType, Priority } from './types'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem('todos')
      if (!saved) return []
      const parsed = JSON.parse(saved)
      return parsed.map((t: Partial<Todo> & { id: number; text: string }) => ({
        id: t.id,
        text: t.text,
        completed: t.completed ?? false,
        priority: t.priority ?? 'medium',
        dueDate: t.dueDate ?? null,
        tags: t.tags ?? [],
      }))
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string, priority: Priority = 'medium', dueDate: string | null = null) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false, priority, dueDate, tags: [] },
    ])
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const editTodo = (id: number, updates: Partial<Omit<Todo, 'id'>>) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    )
  }

  const reorderTodos = (activeId: number, overId: number) => {
    setTodos((prev) => {
      const oldIndex = prev.findIndex((t) => t.id === activeId)
      const newIndex = prev.findIndex((t) => t.id === overId)
      if (oldIndex === -1 || newIndex === -1) return prev
      const updated = [...prev]
      const [moved] = updated.splice(oldIndex, 1)
      updated.splice(newIndex, 0, moved)
      return updated
    })
  }

  const [filter, setFilter] = useState<FilterType>('all')

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app">
      <h1>Todo</h1>
      <TodoInput onAdd={addTodo} />
      <TodoFilter filter={filter} onFilterChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} onReorder={reorderTodos} />
    </div>
  )
}

export default App
