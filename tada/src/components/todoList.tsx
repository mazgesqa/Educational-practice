import type { Todo } from '../types'
import { TodoItem } from './todoItem'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string, isDone: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => {
  if (todos.length === 0) return <p className="empty-state">Пока здесь пусто. Добавь первую задачу!</p>

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
