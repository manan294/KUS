import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import {motion} from 'motion/react'


const Card = ({ width, start, para, hover="false" }) => {
  return (
    <motion.div whileHover={
    hover === "true"
      ? { backgroundColor: "#7443ff", padding: "4vh", color: "white",duration:100,transition:"all" }
      : { padding:"4vh",duration:0,transition:"all"}
  } 
    className={`w-1/2 bg-zinc-200 p-5 rounded-xl duration-700 transition-all ${width} min-h-[27rem] flex flex-col justify-between`}>

      <div>

        <div className='w-full flex justify-between items-center'>
          {start === true ? (
          <h3> Get in touch</h3>
          ):(
          <h3> Up next: Culture</h3>
          )}
          <IoIosArrowRoundForward className='text-3xl' />
        </div>

        {start === true ? (

          <h1 className='text-3xl font-medium mt-5'>Let's get to it <br />together</h1>

        ) : (
          <h1 className='text-3xl font-medium mt-5'>Who we are</h1>

        )}
      </div>


      <div className='down w-full'>
        {
          start === true ? (
            <>
              <h1 className='text-5xl tracking-tight font-semibold leading-none'> Start Project</h1>
              <button className='rounded-full py-1 mt-3 px-4 border-1'>Contact us</button>
            </>

          ):null
        }


        {
          para && (
            <p  className='text-base text-zinc-500'>Explore what drives our team</p>
          )
        }
      </div>
    </motion.div>
  )
}

export default Card