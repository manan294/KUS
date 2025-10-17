import React from 'react'

const Stripe = ({ val }) => {

    return (
        <div className="w-full w-[16.66%] flex gap-2 items-center bg-zinc-200 text-black justify-between px-7 py-4 border-t border-b border-r border-zinc-600">
        <img
          
          src={val.url}
          alt=""
        />
      <span className="font-semibold text-xl text-black">{val.number}</span>
    </div>
    )
}

export default Stripe