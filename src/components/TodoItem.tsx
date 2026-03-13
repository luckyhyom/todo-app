import { useState, FormEvent } from 'react'
import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, text: string) => void
}

function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(todo.id, trimmed)
    setEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {editing ? (
        <form className="edit-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <button type="submit">저장</button>
          <button type="button" onClick={handleCancel}>취소</button>
        </form>
      ) : (
        <>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span onDoubleClick={() => setEditing(true)}>{todo.text}</span>
          </label>
          <div className="todo-actions">
            <button className="edit-btn" onClick={() => setEditing(true)}>수정</button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>삭제</button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
