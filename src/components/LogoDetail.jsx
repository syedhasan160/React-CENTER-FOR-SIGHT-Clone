import React from 'react'
import docpic from '../assets/docpic.png'
import bottompic from '../assets/fourthpagepic.png'
import { FaAngleRight } from "react-icons/fa";

const LogoDetail = () => {
    console.log(bottompic)
  return (
    <div className='mt-12 ml-38 mr-38 h-full'>
        <div className='flex gap-10'>
            <img src={docpic} width={575} className='ml-3 rounded-lg'/>
            <div className='mt-1'>
            <h1 className='text-[35px] text-[#3b237b] mb-5'>Highly Skilled Eye Specialists </h1>
            <p className='font-semibold  text-lg text-[#1f0662]'>Best-In-class Treatment</p>
            <p className='mt-1.5 leading-[25px]'>Centre for Sight was established with a mission to provide the best quality of comprehensive eye care with a personal touch. It has gradually established itself as one of the best eye hospitals in India, where a team of highly skilled and experienced doctors who have profound knowledge is well-equipped with the latest surgical and diagnostic technology to offer successful treatment. The doctors at CFS cater to all sorts of eye care services and surgeries like LASIK eye surgery, specs removal operation, blade-free cataract surgery, glaucoma, retina treatment, squint treatment, keratoconus treatment, and more.</p>
            <button className='hover:bg-yellow-400 transition-all flex items-center gap-2 px-7 py-1.5 rounded-full border-2 border-[#3b237b]  mb-3 mt-4'>Find an Eye Doctor <span className='text-center'><FaAngleRight/></span></button>
           </div>
       </div>
       <div className='mt-39 flex justify-center'>
        <img src="https://www.centreforsight.net/wp-content/uploads/2025/02/clients-1.webp" alt="" />
       </div>
       <div className='flex gap-5 mt-5 ml-1'>
        <button className='bg-amber-300 text-[#3b237b]font-semibold rounded-sm px-7 py-1.5 cursor-pointer'>Locate a Centre</button>
        <p className='text-[15px] flex items-center cursor-pointer'>Learn more about Centre for sight</p>
       </div>
   </div>
    
  )
}

export default LogoDetail