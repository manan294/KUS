import React from 'react'
import Navbar from './components/Navbar'
import Work from './components/Work'
import Stripes from './components/Stripes'
import Products from './components/Products'
import Marquees from './components/Marquees'
import Cards from './components/Cards'
import {motion, useScroll} from 'motion/react'


const App = () => {

const {scrollYProgress} = useScroll()

  return (
    <div className='min-h-screen w-full overflow-x-hidden bg-zinc-100 text-white'>

      <motion.div 
      style={{
        scaleX:scrollYProgress,
        // backdropFilter: 'blur(10px)',
        // transformOrigin: "0%",
        background: 'linear-gradient(90deg, #6366F1, #A855F7, #EC4899)', 
      }}
      className='h-3 w-full fixed top-0 left-0 bg-violet-600 shadow-lg rounded-full'>

      </motion.div>


      <Navbar />
      <Work/>
      <Stripes/>
      <Products/>
      <Marquees/>
      <Cards/>
    </div>
  )
}

export default App