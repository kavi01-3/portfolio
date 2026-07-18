import React from 'react'
import { Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/nav.jsx'
import Foot from './components/footer.jsx'
import Home from "./pages/home.jsx"
import About from './pages/About.jsx'
import Skills from './pages/skills.jsx'
import Project from './pages/project.jsx'

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/project' element={<Project />} />
      </Routes>
      <Foot />
    </div>
  )
}
