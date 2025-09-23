import { useState } from 'react'
import logo from './reserv.png'

export default function App() {
  const [tasks, setTasks] = useState([
    { id: Date.now(), text: 'Aprender Hooks' }
  ])
  const [input, setInput] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const newTask = { id: Date.now(), text }
    setTasks(prev => [newTask, ...prev])
    setInput('')
  }

  function handleRemove(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="page">
      <img src={logo} alt="Reserv Logo" className="logo" />
      <div className="container">
        <h1>To-Do List (React)</h1>
        <form onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Digite uma tarefa…"
            value={input}
            onChange={e => setInput(e.target.value)}
            aria-label="Nova tarefa"
          />
          <button type="submit">Adicionar</button>
        </form>
        <ul>
          {tasks.map(t => (
            <li key={t.id}>
              <span className="task-text">{t.text}</span>
              <button onClick={() => handleRemove(t.id)} aria-label={`Remover ${t.text}`}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
