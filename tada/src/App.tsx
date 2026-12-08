import { useEffect, useState } from 'react'
import type { Todo } from './types'
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from './Api'
import { TodoForm } from './components/todoForm'
import { TodoList } from './components/todoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadTodos = async () => {
      try {
        setLoading(true)
        setTodos(await fetchTodos())
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить задачи')
      } finally {
        setLoading(false)
      }
    }

    void loadTodos()
  }, [])

  const handleAdd = async (title: string) => {
    try {
      setError(null)
      const newTodo = await addTodo(title)
      setTodos((prev) => [...prev, newTodo])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось добавить задачу')
    }
  }

  const handleToggle = async (id: string, isDone: boolean) => {
    try {
      setError(null)
      const updated = await toggleTodo(id, isDone)
      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось обновить задачу')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      setError(null)
      await deleteTodo(id)
      setTodos((prev) => prev.filter((todo) => todo.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось удалить задачу')
    }
  }

  if (loading) return <div className="loading-state">Загружаем твои задачи…</div>

  return (
    <main className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <p className="eyebrow">Твой личный планировщик</p>
          <h1>Мой список задач</h1>
          <p className="subtitle">Держи важное под контролем и двигайся вперёд.</p>
        </header>
        <section className="todo-card" aria-label="Список задач">
          <TodoForm onAdd={handleAdd} />
          {error && <p className="error-message" role="alert">{error}</p>}
          <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
        </section>
      </div>
    </main>
  )
}

export default App
