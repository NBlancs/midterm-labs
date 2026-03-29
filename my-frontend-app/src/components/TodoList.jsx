import { useState } from 'react'
import TodoItem from './TodoItem'

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Build a simple auth flow', done: true },
    { id: 2, text: 'Add your first real todo item', done: false },
  ])
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = (event) => {
    event.preventDefault()

    const trimmedTodo = newTodo.trim()
    if (!trimmedTodo) {
      return
    }

    setTodos((previousTodos) => [
      ...previousTodos,
      {
        id: Date.now(),
        text: trimmedTodo,
        done: false,
      },
    ])
    setNewTodo('')
  }

  const handleToggleTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const handleDeleteTodo = (id) => {
    setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id))
  }

  const handleEditTodo = (id, updatedText) => {
    const trimmedText = updatedText.trim()
    if (!trimmedText) {
      return
    }

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo,
      ),
    )
  }

  return (
    <section className="todo-card" aria-label="Todo list">
      <h2>Todo list</h2>
      <p className="auth-hint">Track what you need to finish today.</p>

      <form className="todo-form" onSubmit={handleAddTodo}>
        <input
          type="text"
          value={newTodo}
          onChange={(event) => setNewTodo(event.target.value)}
          placeholder="Add a new task"
          aria-label="New todo"
        />
        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onEdit={handleEditTodo}
          />
        ))}
      </ul>
    </section>
  )
}

export default TodoList
