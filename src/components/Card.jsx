import React from 'react'

const Card = (props) => {
  return (
    <div className='Card-container'>
      <h1>{props.Name}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
