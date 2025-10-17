import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
    <div className='max-w-screen-xl flex items-center justify-between py-5 mx-auto border-b-1 border-zinc-700'>

      <div className='nleft flex items-center'>
        <img src="https://cdn.prod.website-files.com/64fecceda7b376ccd0b96a90/64fecceda7b376ccd0b96b2d_favicon.png" alt="" />

        <div className='links flex gap-14 ml-25'>
          {["Home", "Work", "Culture", "", "News"].map((elem, index) => (
            elem.length === 0 ?
              <span key={index} className='w-[0.3vh] h-7 bg-zinc-700'></span> :
              <a key={index} className='text-sm flex text-black items-center gap-1' href="#">
                {index === 1 &&
                  (<span style={{ boxShadow: "0 0 0.45em #00FF19 " }} className='inline-block w-1.5 h-1.5 bg-green-500 rounded-full '></span>)}
                {elem}
              </a>)
          )}
        </div>
      </div>

      <Button />

    </div>
  )
}

export default Navbar