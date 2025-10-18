import { useMotionValueEvent, useScroll } from "motion/react";
import * as motion from "motion/react-client"

import React from 'react'

const Work = () => {

    var images = [
        { url: "https://images.unsplash.com/photo-1549317336-206569e8475c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687", top: "50%", left: "50%", isActive: false },
        { url: "https://plus.unsplash.com/premium_photo-1686844461936-c65639db3ed9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764", top: "56%", left: "44%", isActive: false },
        { url: "https://images.unsplash.com/photo-1709526867397-2aa7f535868f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=677", top: "45%", left: "56%", isActive: false },
        { url: "https://images.unsplash.com/photo-1666760012359-b9a91c518c1a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735", top: "60%", left: "53%", isActive: false },
        { url: "https://plus.unsplash.com/premium_photo-1674163252678-eb3ae8ca5b46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764", top: "43%", left: "40%", isActive: false },
        { url: "https://plus.unsplash.com/premium_photo-1671199850163-3558258bdb74?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=627", top: "65%", left: "55%", isActive: false },
    ]

    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (latest) => {
        console.log("Page scroll: ", latest)
    })

    return (
        <div className='w-full mt-10'>
            <div className='relative max-w-screen-xl mx-auto'>
                <h1 className='text-[28vw] text-center font-medium select-none text-black leading-none'>Work</h1>
                <div className='w-full h-full absolute top-0'>
                    {images.map(
                        (elem, index) =>
                        (elem.isActive && (
                            <img
                                key={index}
                                className='absolute w-55 h-55 rounded-lg -translate-x-[50%] -translate-y-[50%]'
                                src={elem.url} style={{ top: elem.top, left: elem.left }}
                                alt=""
                            />
                        )
                        ))}
                </div>

            </div>
        </div>
    )
}

export default Work