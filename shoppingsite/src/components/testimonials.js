import React from 'react'
import Navbar from './navbar'
import Footer from './footer'
import Testimonialmainbox from './testimonialmainbox'
import Testimonialminibox from './testimonialminibox'
import calm from './cat maskot calm.png'
import heart from './cat maskot heart.png'
import hello from './cat maskot hello.png'
import thumb from './cat maskot thumb.png'


function Testimonials() {
  return (
    <div className='alltestimonials'>
        <Navbar/>
        <h1 id='testimonialsheading'>What Our Clients Say</h1>
        <p id='testimonialsmini'>Real words from real people who love what we do.</p>
        <div className='review'>
          <Testimonialmainbox/>
        </div>
        <div className='review'>
          <Testimonialminibox quote="Fantastic service and a lovely team." name="Pilota Wilson" job="Marketing Lead, Brand x" pic={thumb}/>
          <Testimonialminibox quote="Professional, timely and creative" name="Billu Jain" job="Photographer" pic={hello}/>
        </div>
        <div className='review'>
          <Testimonialminibox quote="We had a wonderful experience" name="Mrs.Billi" job="Artist" pic={calm}/>
          <Testimonialminibox quote="Absolutely amazing products!" name="Billa Khan" job="Designer" pic={heart}/>
        </div>
        <br></br>
        <hr></hr>
        <Footer/>
    </div>
  )
}

export default Testimonials