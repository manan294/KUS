import React from 'react'

const Marquee = ({imagesurl}) => {
  return (
    <div className='flex w-full py-5   h-20 gap-20 whitespace-nowrap'>
      {imagesurl.map((url,index) => <img key={index} src={url} className='w-30 flex-shrink-0'/> )}
      {imagesurl.map((url,index) => <img key={index} src={url} className='flex-shrink-0'/> )}
    </div>
  )
}

export default Marquee