import { useState } from 'react'
import Login from './components/Login'
import ComposeEmail from './components/ComposeEmail'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Profile from './Pages/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/compose" element={<ComposeEmail/>} />
      <Route path="/" element={<Dashboard/>} />
      <Route path="/profile"  element={<Profile/>} />
    </Routes>
  )
}

export default App