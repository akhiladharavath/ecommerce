import React from 'react'

const Card = ({image, name, price}) => {
  return (
    <div className='flex rounded-xl p-3'>
        <div className=''>
        <img src={image} alt="image" className='w-50 rounded-xl'/>
        <h1 className='text-xl'>{name}</h1>
        <h1 className='text-lg'>{price}</h1>
        </div>
      
    </div>
  )
}

export default Card
