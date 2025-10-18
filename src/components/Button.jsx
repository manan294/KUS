import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

const Button = ({title="Get Started"}) => {
  return (
    <div className='min-w-40 px-4 py-2 bg-zinc-900 rounded-full duraton-800 text-white hover:bg-zinc-100 hover:text-black'>
        <span className='flex items-center justify-between gap-2 text-sm font-semibold'>{title}<IoIosReturnRight className='text-2xl' /></span>
    </div>
  )
}

export default Button