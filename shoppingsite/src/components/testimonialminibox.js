import React from 'react'

function Testimonialminibox(props) {
  return (
    <div className='testimonialminiboxandpic'>
    <div className='testimonialminibox'>
        <div id='testimonialminiboxquote'><h2>{props.quote}</h2></div>
        <div id='testimonialminiboxname'><h3>{props.name}</h3><p>{props.job}</p></div>
    </div>
    <div id='maskotpic'><img src={props.pic}></img></div>
    </div>
  )
}

export default Testimonialminibox