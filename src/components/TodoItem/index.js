import './index.css'

const TodoItem = props => {
  const {simpleTodos, deleteTodo} = props
  const {id, title} = simpleTodos

  const onDeleteTodo = () => {
    deleteTodo(id)
  }

  return (
    <li className="todo-con">
      <p className="todo-descript">{title}</p>
      <button className="delete-button" type="button" onClick={onDeleteTodo}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
