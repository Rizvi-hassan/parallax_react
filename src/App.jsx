import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MoonLand from './pages/MoonLand'
import Navbar from './components/Navbar'
import FireWatch from './pages/FireWatch'
import FireWatch2 from './pages/FireWatch2'


const App = () => {
  return (
    <div style={{width: '100%'}}>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<MoonLand/>} />
          <Route path='/firewatch' element={<FireWatch/>} />
          <Route path='/firewatch2' element={<FireWatch2/>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App