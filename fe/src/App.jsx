import { useState } from 'react'
import Login from './components/Login'
import ComposeEmail from './components/ComposeEmail'
import './App.css'
import { Routes,Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={<ComposeEmail/>} />
    </Routes>
  )
}

export default App