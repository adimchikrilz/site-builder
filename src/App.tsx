import  Home  from './pages/Home'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Pricing from './pages/Pricing'
import Community from './pages/Community'
import View from './pages/View'
import Projects from './pages/Projects'
import MyProjects from './pages/MyProjects'
import Preview from './pages/Preview'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/pricing" element={<Pricing/>} />
        <Route path="/projects/:projectId" element={<Projects/>} />
        <Route path="/projects" element={<MyProjects/>} />
        <Route path="/preview/:projectId" element={<Preview/>} />
        <Route path="/preview/:projectId/:versionId" element={<Preview/>} />
        <Route path="/view/:projectId" element={<View/>} />
        <Route path="/community" element={<Community/>} />
      </Routes>
    </div>
  )
}

export default App
