import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = {isEditing: false, editedTitle: this.props.simpleTodos.title}

  handleDelete = () => {
    const {simpleTodos, deleteTodo} = this.props
    deleteTodo(simpleTodos.id)
  }

  handleCheckbox = () => {
    const {simpleTodos, toggleComplete} = this.props
    toggleComplete(simpleTodos.id)
  }

  handleEdit = () => {
    this.setState({isEditing: true})
  }

  handleSave = () => {
    const {simpleTodos, updateTodoTitle} = this.props
    updateTodoTitle(simpleTodos.id, this.state.editedTitle)
    this.setState({isEditing: false})
  }

  render() {
    const {simpleTodos} = this.props
    const {id, completed} = simpleTodos
    const {isEditing, editedTitle} = this.state

    return (
      <li className='todo-con'>
        <input
          type='checkbox'
          checked={completed}
          onChange={this.handleCheckbox}
        />

        {isEditing ? (
          <input
            type='text'
            value={editedTitle}
            onChange={e => this.setState({editedTitle: e.target.value})}
            className='edit-input'
          />
        ) : (
          <p className={`todo-descript ${completed ? 'completed' : ''}`}>
            {simpleTodos.title}
          </p>
        )}

        {isEditing ? (
          <button className='save-button' onClick={this.handleSave}>
            Save
          </button>
        ) : (
          <button className='edit-button' onClick={this.handleEdit}>
            Edit
          </button>
        )}

        <button className='delete-button' onClick={this.handleDelete}>
          Delete
        </button>
      </li>
    )
  }
}

export default TodoItem
