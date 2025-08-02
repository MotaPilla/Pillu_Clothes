import React from 'react'
import cloth2 from './cloth2.png'
import { Link } from 'react-router-dom'

function Herosection() {
  return (
    <section className='allhero'>
        <div className='herotext'>
            <div className='headline'>
                <h1>Style That,</h1>
                <h1>Speaks for You</h1>
            </div>
            <div className='subheadline'>
                <h3>
                    Discover the latest trends in fashion and redefine your personal style with our curated collection of clothing designed for comfort, elegance, and self-expression. Whether you're dressing for a casual day out, a special occasion, or building a timeless capsule wardrobe, our pieces are crafted to make you feel confident, bold, and effortlessly stylish. From statement-making silhouettes to everyday essentials, explore a world of fashion where quality meets creativity, and every outfit tells your story.
                </h3>

            </div>
            <div className='cta'>
                <Link to='/shop' className='link'><h5>Shop Now | Explore Collection</h5></Link>
            </div>
        </div>
        <div >
            <img src={cloth2} className='heropic' style={{backgroundColor:'green'}}></img>
        </div>
    </section>
  )
}
export default Herosection