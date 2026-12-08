import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string, isDone: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => (
  <li className="todo-item">
    <input
      className="todo-checkbox"
      type="checkbox"
      checked={todo.is_done}
      onChange={() => void onToggle(todo.id, !todo.is_done)}
      aria-label={`Отметить задачу «${todo.title}»`}
    />
    <span className={`todo-title${todo.is_done ? ' completed' : ''}`}>{todo.title}</span>
    <button className="delete-button" onClick={() => void onDelete(todo.id)} type="button">
      Удалить
    </button>
  </li>
)
