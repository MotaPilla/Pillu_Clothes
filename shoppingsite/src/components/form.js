import React from 'react'
import cloth12 from './cloth12.png'

function Form() {
  return (
    <section className='form'>
        <div>
            <img src={cloth12} className='formimg'></img>
        </div>
        <div>
            <div>
                <h1 className='customheading'>Make Your Custom Tshirt!</h1>
            </div>
            <div className='formrow'>
                <input type='text' placeholder='Name' className='entering'></input><br></br>
                <input type='text' placeholder='Email' className='entering'></input><br></br>
            </div>
            <div className='formrow'>
                <input type='text' placeholder='Size' className='entering'></input><br></br>
                <input type='text' placeholder='Colour' className='entering'></input><br></br>
            </div>
            <div className='formrow'>
                <button className='submit'>Submit</button>
            </div>
        </div>
    </section>
  )
}

export default Form