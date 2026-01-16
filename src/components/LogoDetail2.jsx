import React from 'react'
import patientpic from '../assets/fifthpagepic.png'
import { FaAngleRight } from "react-icons/fa";

const LogoDetail2 = () => {
  return (
    <div className='mt-18 ml-45 mr-39 h-full'>
      <div className='flex gap-10'> 
        <div className='mt-1'>
          <h1 className='text-[35px] text-[#3b237b] ml-3 mb-5 font-medium'>Technology Advancement</h1>
          <p className='leading-[26px] mt-8.5 p-1'>
            At Centre for Sight (CFS),we are pioneers in utilizing cutting edge technology to revolutionize eye care,including innovative procedures such as SILK (Smooth Incision Lenticule Keratomileusis) and SMILE (Small Incision Lenticule Extraction). We firmly believe that effective eye care requires the seamless integration of state-of-the-art technology with the expertise of our highly skilled specialists. Our commitment to quality eye care is unwavering, and our guiding principle is to make advanced eye care accessible to everyone.
          </p>
          <button className='hover:bg-yellow-400 transition-all flex items-center gap-2 px-6 py-1.5 rounded-full border-2 border-[#3b237b] mb-3 mt-7.5 ml-2'>
            See our Technology <FaAngleRight />
          </button>
        </div>
        <img src={patientpic} width={560} className='ml-3 rounded-lg' />
      </div>
      <div className='mt-15 flex justify-center'>
      </div>
    </div>
  )
}

export default LogoDetail2
