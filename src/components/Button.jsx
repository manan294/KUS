import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

const Button = ({title="Get Started"}) => {
  return (
    <div className='min-w-40 px-4 py-1 bg-zinc-200 rounded-full border text-black'>
        <span className='flex items-center justify-between gap-2 text-sm font-semibold'>{title}<IoIosReturnRight /></span>
    </div>
  )
}

export default Button