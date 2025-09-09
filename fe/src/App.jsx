import { useState } from 'react'
import Login from './components/Login'
import ComposeEmail from './components/ComposeEmail'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/compose" element={<ComposeEmail/>} />
      <Route path="/" element={<Dashboard/>} />
    </Routes>
  )
}

export default App