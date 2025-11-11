import React from 'react'
import {motion} from 'motion/react'

const Marquee = ({ imagesurl }) => {
  return (
    <div className='flex w-full gap-40 overflow-auto '>


      <motion.div 
      initial={{x:"0"}} 
      // animate={{x:"-100%"}}
      transition={{ease:"linear",duration:10}}
      className='flex w-full py-5 h-20 bg-blue-300'>
        {imagesurl.map((url, index) => <img key={index} src={url} className='' />)}
      </motion.div>

     <motion.div 
      initial={{x:"0"}} 
      // animate={{x:"-100%"}}
      transition={{ease:"linear",duration:10}}
      className='flex w-full py-5 h-10 gap-20'>
        {imagesurl.map((url, index) => <img key={index} src={url} className='' />)}
      </motion.div>

    </div>
  )
}

export default Marquee