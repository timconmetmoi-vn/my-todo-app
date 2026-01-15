import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('my-todos')
    return saved ? JSON.parse(saved) : []
  })
  
  const [task, setTask] = useState('')
  const [editingId, setEditingId] = useState(null) // ID của task đang được sửa
  const [editText, setEditText] = useState('')   // Nội dung mới khi đang sửa

  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos))
  }, [todos])

  // --- CREATE ---
  const addTask = () => {
    if (task.trim() === '') return
    const newTodo = { id: Date.now(), text: task, completed: false }
    setTodos([newTodo, ...todos])
    setTask('')
  }

  // --- DELETE ---
  const deleteTask = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  // --- UPDATE (Trạng thái hoàn thành) ---
  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  // --- UPDATE (Nội dung chữ) ---
  const startEdit = (todo) => {
    setEditingId(todo.id)
    setEditText(todo.text)
  }

  const saveEdit = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: editText } : t))
    setEditingId(null)
    setEditText('')
  }

  return (
    <div className="todo-container">
      <h2>TODO CRUD</h2>
      
      <div className="input-group">
        <input 
          value={task} 
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Thêm việc mới..."
        />
        <button onClick={addTask}>THÊM</button>
      </div>

      <div className="todo-list">
        {todos.map((item) => (
          <div key={item.id} className="todo-item">
            {editingId === item.id ? (
              // Giao diện khi đang SỬA
              <>
                <input 
                  className="edit-input"
                  value={editText} 
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit(item.id)}
                />
                <button onClick={() => saveEdit(item.id)}>Lưu</button>
                <button onClick={() => setEditingId(null)}>Hủy</button>
              </>
            ) : (
              // Giao diện hiển thị bình thường (READ)
              <>
                <span 
                  onClick={() => toggleComplete(item.id)}
                  style={{ textDecoration: item.completed ? 'line-through' : 'none', flex: 1, cursor: 'pointer' }}
                >
                  {item.text}
                </span>
                <button onClick={() => startEdit(item)}>Sửa</button>
                <button onClick={() => deleteTask(item.id)} style={{color: 'red'}}>Xóa</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App