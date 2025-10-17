import React from 'react'
import Stripe from './Stripe'

const Stripes = () => {

    var data = [
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/6796cbd97af8fb6fc9bbb4c6_cssda.svg", number: 48 },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/666359b597d53302df1b88f5_660191f0bd52de169c0dbc94_Logo-black.svg", number: 2 },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/6796cbd90e91519a09b8b326_awwwards.svg", number: 11 },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/6796cbd97af8fb6fc9bbb4c6_cssda.svg", number: 48 },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197f0/666359b597d53302df1b88f5_660191f0bd52de169c0dbc94_Logo-black.svg", number: 2 },
        { url: "https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/6796cbd90e91519a09b8b326_awwwards.svg", number: 11 },

    ]

    return (
        <div className='flex items-center w-screen mt-22 overflow-x-hidden'>
            {data.map((elem,index)=>(<Stripe val={elem} key={index}/>)) }
        </div>
    )
}

export default Stripes