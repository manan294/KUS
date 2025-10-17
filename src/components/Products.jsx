import React from 'react'
import Product from './Product'

const Products = () => {

    var products = [

        {
            title: "Brand Strategy", description: ` Refokus builds brands with purpose and clarity combining branding
strategy, visual identity, and storytelling to create real emotional
connection, the highest source of engagement. Our process aligns
your vision with your audience, delivering a brand that inspires,
differentiates, and converts across every touchpoint`, live: true, case: false,
img:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/6867e5af4ce59d080b9ebf42_branding-big.webp"
        },

        {
            title: "Webflow Development", description: `Webflow development is at the heart of what we do. Using
Webflow's power and flexibility, we create fully functional,
customizable, responsive websites quickly, repurposing saved time to
enhance user experiences. Our expertise includes API integrations
and building on top of Webflow, delivering robust, scalable, and
easy-to-manage sites.`, live: true, case: true,
img:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66c3bb125095523f5ce87a2a_9.webp"
        },
        {
            title: "Creative Development", description: ` 
Creative development at Refokus brings innovation to life. Our team
combines artistic vision with technical expertise, using WebGL (with
ThreeJS), GSAP, and AI integrations to create captivating,
high-performing websites. We fuse creativity with strategy to drive
engagement and measurable results.`, live: true, case: true,
img:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66c3bb13c9d1cdce681e0e73_10.webp"

        },

        {
            title: "Web Design", description: ` 
Creative development at Refokus brings innovation to life. Our team
combines artistic vision with technical expertise, using WebGL (with
ThreeJS), GSAP, and AI integrations to create captivating,
high-performing websites. We fuse creativity with strategy to drive
engagement and measurable results.`, live: true, case: true,
img:"https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66c3bb13c9d1cdce681e0e73_10.webp"

        },
    ]

    return (
        <div className='mt-[25vh] mb-[25vh] px-10'>
            <div>
                <h1 className='text-center font-semibold text-black w-[full] mx-auto border-b-2 p-5 text-7xl'>Brands & Websites</h1>
            </div>
            {products.map((val,index)=><Product val={val} key={index} />)}
            
        </div>
    )
}

export default Products