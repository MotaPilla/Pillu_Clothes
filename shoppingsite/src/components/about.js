import React from 'react'
import Navbar from './navbar'
import cloth4 from './cloth4.png'
import Aboutdata from './aboutdata'
import Footer from './footer'

function About() {
  return (
    <div className='allabout'>
        <Navbar/>
        <Aboutdata/>  
        <br></br>
        <hr></hr>
        <Footer/>
    </div>
  )
}

export default About