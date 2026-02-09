import { useState } from 'react'

import './App.css'
import Navabar from './Navabar'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Shop from './Shop'
import Login from './Login'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>


<Navabar/>
 
  <Routes>
<Route path='Home' element={<Home/>}/>
<Route path='About' element={<About/>}/>
<Route path='Contact' element={<Contact/>}/>
<Route path='Shop' element={<Shop/>}/>
<Route path='Login' element={<Login/>}/>

  </Routes>
    </>
  )
}

export default App
