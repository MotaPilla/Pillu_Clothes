import React from 'react'
import normal from './normal maskot.png'

function Testimonialmainbox() {
  return (
    <div className='testimonialmainbox'>
        <div id='testimonialmainimg'><img src={normal}></img></div>
        <div id='testimonialmainboxquote'><h2>"This changes my life. I've never been more satisfied in my life!".</h2></div>
        <div id='testimonialmainboxname'><h3>Billu Pillu</h3><p>CEO</p></div>
    </div>
  )
}

export default Testimonialmainbox