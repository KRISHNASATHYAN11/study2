import React from 'react'

const Card = (display) => { 
  return (
    <>

    <div  style={{padding:"10px",borderRadius:"20%"}} className='text-center text-dark border border w-25 border-primary'>
        <h2>{display.title}</h2>
        <p>{display.description}</p>
        <p>${display.price}</p>
        <button className='rounded-pill p-2 text-primary'>{display.comment}</button>

    </div>



    
    </>
  )
}

export default Card