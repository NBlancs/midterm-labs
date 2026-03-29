import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftText, setDraftText] = useState(todo.text)

  const handleStartEdit = () => {
    setDraftText(todo.text)
    setIsEditing(true)
  }

  const handleSaveEdit = () => {
    const trimmedText = draftText.trim()
    if (!trimmedText) {
      return
    }

    onEdit(todo.id, trimmedText)
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setDraftText(todo.text)
    setIsEditing(false)
  }

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <div className="todo-main">
            <input
              type="text"
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              aria-label="Edit todo"
            />
          </div>

          <div className="todo-actions">
            <button className="btn btn-neutral" onClick={handleSaveEdit} type="button">
              Save
            </button>
            <button className="btn btn-neutral" onClick={handleCancelEdit} type="button">
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <label className="todo-main">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => onToggle(todo.id)}
            />
            <span className={todo.done ? 'todo-done' : ''}>{todo.text}</span>
          </label>

          <div className="todo-actions">
            <button className="btn btn-neutral" onClick={handleStartEdit} type="button">
              Edit
            </button>
            <button className="btn btn-neutral" onClick={() => onDelete(todo.id)} type="button">
              Remove
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
