import { useState } from 'react'
import './App.css'

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      onClick={() => onToggle(task.id)}
      className={task.done ? 'done' : ''}//这里的意思是如果task.done为true，则className为'done'，否则为空字符串吗
    >
      <span>{task.text}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(task.id)
        }}
      >
        删除
      </button>
    </li>
  )
}

function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <ul className="task-list">
        <li className="empty">暂无任务</li>
      </ul>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}//这里的key属性是用来帮助React识别哪些元素改变了、添加了或删除了，从而提高渲染效率
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

function App() {//主组件
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')
  const [searchText, setSearchText] = useState('')

  const addTask = (event) => {
    event.preventDefault()//阻止表单提交的默认行为
    const value = text.trim()
    if (!value) return//如果输入为空则不添加任务
    setTasks([...tasks, { id: Date.now(), text: value, done: false }])
    setText('')//添加任务后清空输入框
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }
  const filteredTasks = tasks.filter((task) =>
  task.text.toLowerCase().includes(searchText.toLowerCase())
)

  return (
    <div className="app">
      <h1>任务列表</h1>
      <div className="search-box">
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="搜索任务"
        />
      </div>
      <form className="task-form" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入任务"
        />
        <button type="submit">添加</button>
      </form>
          <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

      </div>
  )
}

export default App
