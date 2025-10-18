import React from 'react'
import Card from './Card'

const Cards = () => {
  return (
    <div className='w-full text-black'>
      <div className='py-20 max-w-screen-xl mx-auto flex justify-center gap-2'>
        <Card width={"basis-1/3"} start={false} para={true} />
        <Card width={"basis-1/2"} start={true} para={false} hover={"bg-violet-600"} texthover={"text-white"}/>
      </div>
    </div>
  )
}

export default Cards