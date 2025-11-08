import React from 'react'
import slack from "../assets/slack (1)(1)(1).png"
import amazon from "../assets/amazon.png"
import woocommerce from "../assets/IMG-20250928-WA0006.jpg"
import meundies from "../assets/meundies.png"
import sitepoint from "../assets/IMG-20250928-WA0002.jpg"

const CompanyLogo = () => {
    const logos = [slack, amazon, woocommerce, meundies, sitepoint]
  return (
    <div className='w-full container mx-auto py-20 gap-8 flex sm:flex-row flex-col sm:items-center items-start'>
        <div className='w-[300px] shrink-0 text-gray-600 border-l-4 border-blue-500 bg-white py-2 z-10
        sm:text-base text-xl font-semibold text-left px-5'>Proud partner at<br />Hubspot and Segment</div>

        <div className='flex whitespace-nowrap animate-marquee'>
            {logos.map((logo, index) => (
                <img key={index} src={logo} alt='company logo' className='mx-12 h-8 w-36 object-contain  grayscale opacity-70
                hover:grayscale-0 hover:opacity-100 transition-all'/>
            ))}

            {/* duplicate logos */}
             {logos.map((logo, index) => (
                <img key={`duplicate-$(index)`} src={logo} alt='company logo' className='mx-12 h-8 w-36 object-contain  grayscale opacity-70
                hover:grayscale-0 hover:opacity-100 transition-all'/>
            ))}

        </div>
    </div>
  )
}

export default CompanyLogo
