import React from 'react'

function Box(props) {
  return (
    <div className='box'>
        <div className='boximg'>
            <img src={props.pic}></img>
        </div>
        <div className='boxtext'>
            <p className='clothname'>{props.name}</p>
            <p>{props.price}   <del>{props.oldprice}</del></p>
        </div>
    </div>
  )
}

export default Box