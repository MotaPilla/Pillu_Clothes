import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Shop from './shop'
import Home from './home'
import Custom from './custom'
import About from './about'
import Testimonials from './testimonials'

function Siteroutes() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/shop' element={<Shop/>}></Route>
            <Route path='/custom' element={<Custom/>}></Route>
            <Route path='/about' element={<About/>}></Route>
            <Route path='/testimonials' element={<Testimonials/>}></Route>
        </Routes>
    </div>
  )
}

export default Siteroutes