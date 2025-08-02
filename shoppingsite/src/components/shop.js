import React from 'react'
import Navbar from './navbar'
import Box from './box'
import cloth2 from './cloth2.png'
import cloth5 from './cloth5.jpeg'
import cloth6 from './cloth6.jpeg'
import cloth7 from './cloth7.jpeg'
import cloth8 from './cloth8.jpeg'
import Footer from './footer'

function Shop() {
  return (
    <div className='allshop'>
        <Navbar/>
        <h1 className='shopintro'>☣︎ Our Latest Fits ☣︎</h1>
        <section className='shoprow1'>
          <Box pic={cloth5} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth6} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth7} name="COOL outfit" price="$199" oldprice="$599"/>  
        </section>
        <section className='shoprow1'>
          <Box pic={cloth8} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth5} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth6} name="COOL outfit" price="$199" oldprice="$599"/> 
        </section>
        <section className='shoprow1'>
          <Box pic={cloth7} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth8} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth5} name="COOL outfit" price="$199" oldprice="$599"/> 
        </section>
        <section className='shoprow1'>
          <Box pic={cloth6} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth7} name="COOL outfit" price="$199" oldprice="$599"/> 
          <Box pic={cloth8} name="COOL outfit" price="$199" oldprice="$599"/> 
        </section>
        <br></br>
        <br></br>
        <hr></hr>
        <Footer/>
    </div>
  )
}

export default Shop