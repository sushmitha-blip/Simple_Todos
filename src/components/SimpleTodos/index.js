import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening', completed: false},
  {id: 2, title: 'Rent the movie for tomorrow movie night', completed: false},
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    completed: false,
  },
  {id: 4, title: 'Drop the parcel at Bloomingdale', completed: false},
  {id: 5, title: 'Order fruits on Big Basket', completed: false},
  {id: 6, title: 'Fix the production issue', completed: false},
  {id: 7, title: 'Confirm my slot for Saturday Night', completed: false},
  {id: 8, title: 'Get essentials for Sunday car wash', completed: false},
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    newTodo: '',
  }

  deleteTodo = id => {
    const filteredTodos = this.state.todosList.filter(each => each.id !== id)
    this.setState({todosList: filteredTodos})
  }

  // ✅ ADD todo(s)
  addTodo = () => {
    const {newTodo, todosList} = this.state
    if (newTodo.trim() === '') return

    const words = newTodo.trim().split(' ')
    const lastWord = words[words.length - 1]
    const count = parseInt(lastWord)
    const baseTitle = isNaN(count) ? newTodo : words.slice(0, -1).join(' ')

    const newTodos = []

    const total = isNaN(count) ? 1 : count

    for (let i = 1; i <= total; i++) {
      newTodos.push({
        id: Date.now() + i,
        title: total === 1 ? baseTitle : `${baseTitle} ${i}`,
        completed: false,
      })
    }

    this.setState({
      todosList: [...todosList, ...newTodos],
      newTodo: '',
    })
  }

  toggleComplete = id => {
    const updated = this.state.todosList.map(todo =>
      todo.id === id ? {...todo, completed: !todo.completed} : todo,
    )
    this.setState({todosList: updated})
  }

  updateTodoTitle = (id, newTitle) => {
    const updated = this.state.todosList.map(todo =>
      todo.id === id ? {...todo, title: newTitle} : todo,
    )
    this.setState({todosList: updated})
  }

  render() {
    const {todosList, newTodo} = this.state

    return (
      <div className='app-con'>
        <div className='home-con'>
          <h1 className='heading'>Simple Todos</h1>

          {/* ✅ Input and Add button */}
          <div className='add-todo'>
            <input
              type='text'
              placeholder='Enter Todo'
              value={newTodo}
              onChange={e => this.setState({newTodo: e.target.value})}
            />
            <button type='button' onClick={this.addTodo}>
              Add
            </button>
          </div>

          {/* ✅ Todo List */}
          <ul className='simple-todos-con'>
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                simpleTodos={eachTodo}
                deleteTodo={this.deleteTodo}
                toggleComplete={this.toggleComplete}
                updateTodoTitle={this.updateTodoTitle}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
