import React from 'react'
import cloth4 from './cloth4.png'

function Aboutdata() {
  return (
    <div>
        <div className='about'>
                    <div className='aboutdata'>
                        <div className='aboutheading'>
                            <h1>About The Wardrobe Co.</h1>
                        </div>
                        <div className='aboutlines'>
                            <p className='aboutline'>
                            At The Wardrobe Co., we believe that great style starts with timeless pieces that feel as good as they look. Our mission is to make dressing well simple, effortless, and accessible — without ever compromising on quality.
                            </p>
                            <p className='aboutline'>
                            Founded with a love for thoughtful design and lasting craftsmanship, The Wardrobe Co. offers a curated collection of versatile clothing made for modern life. Whether you're building your everyday basics or looking for something that turns heads, we create pieces that seamlessly blend comfort, confidence, and individuality.
                            </p>
                            <p>
                            Every garment we make is designed in-house, using premium materials and ethical production practices. We focus on the essentials — flattering fits, neutral tones, clean silhouettes — so you can build a wardrobe that works year-round and never goes out of style.
                            </p>
                            <p className='aboutline'>
                            We’re more than just clothes — we’re here to help you tell your story, one outfit at a time.
                            </p>
                        </div>
                    </div>
                    <div className='aboutpic'>
                        <img src={cloth4}></img>
                    </div>
            </div>
    </div>
  )
}

export default Aboutdata