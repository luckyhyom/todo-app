import { useState, FormEvent } from 'react'
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities'
import type { Todo, Priority } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, updates: Partial<Omit<Todo, 'id'>>) => void
  dragListeners?: SyntheticListenerMap
}

const priorityLabels: Record<Priority, string> = {
  high: '높음',
  medium: '보통',
  low: '낮음',
}

function getDueDateStatus(dueDate: string | null): 'overdue' | 'soon' | 'normal' | null {
  if (!dueDate) return null
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const due = new Date(dueDate + 'T00:00:00')
  const diff = due.getTime() - now.getTime()
  const days = diff / (1000 * 60 * 60 * 24)
  if (days < 0) return 'overdue'
  if (days <= 2) return 'soon'
  return 'normal'
}

function TodoItem({ todo, onToggle, onDelete, onEdit, dragListeners }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [tagInput, setTagInput] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(todo.id, { text: trimmed })
    setEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setEditing(false)
  }

  const handleAddTag = () => {
    const tag = tagInput.trim()
    if (!tag || todo.tags.includes(tag)) {
      setTagInput('')
      return
    }
    onEdit(todo.id, { tags: [...todo.tags, tag] })
    setTagInput('')
  }

  const handleRemoveTag = (tag: string) => {
    onEdit(todo.id, { tags: todo.tags.filter((t) => t !== tag) })
  }

  const dueDateStatus = getDueDateStatus(todo.dueDate)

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
          <div className="todo-main">
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              <span onDoubleClick={() => setEditing(true)}>{todo.text}</span>
            </label>
            <div className="todo-meta">
              <span className={`priority priority-${todo.priority}`}>
                {priorityLabels[todo.priority]}
              </span>
              {todo.dueDate && (
                <span className={`due-date due-date-${dueDateStatus}`}>
                  {todo.dueDate}
                </span>
              )}
            </div>
            {todo.tags.length > 0 && (
              <div className="todo-tags">
                {todo.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                    <button
                      className="tag-remove"
                      onClick={() => handleRemoveTag(tag)}
                    >
                      x
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="tag-input-row">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddTag()
                  }
                }}
                placeholder="태그 추가"
                className="tag-input"
              />
            </div>
          </div>
          <div className="todo-actions">
            <button className="drag-handle" {...dragListeners}>&#9776;</button>
            <button className="edit-btn" onClick={() => setEditing(true)}>수정</button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>삭제</button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
