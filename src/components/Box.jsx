import React from 'react'
import { motion } from 'motion/react'

const Box = () => {
    motion

    return (
        <motion.div
         className='text-black h-10 w-50 bg-sky-400 flex items-center justify-center'
         animate={{
            x:1000,
            rotate:360

         }}
         transition={{
            duration:3,
            delay:2,
         }}
         >
            MOTION
        </motion.div>
    )
}   

export default Box