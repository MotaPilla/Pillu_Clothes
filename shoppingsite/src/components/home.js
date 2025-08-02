import React from 'react'
import Navbar from './navbar'
import Herosection from './herosection'
import Footer from './footer'

function Home() {
  return (
    <div className='allhome'>
        <Navbar/>
        <Herosection/>
        <br></br>
        <br></br>
        <hr></hr>
        <Footer/>
    </div>
  )
}

export default Home