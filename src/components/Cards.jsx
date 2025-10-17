import React from 'react'
import Card from './Card'

const Cards = () => {
  return (
    <div className='w-full text-black'>
      <div className='py-32 max-w-screen-xl mx-auto flex gap-3'>
        <Card/>
        <Card/>
      </div>
    </div>
  )
}

export default Cards