import React from 'react'
import { IoMdCall } from "react-icons/io";
import { FaEarthAfrica } from "react-icons/fa6";
import '../components/FooterBox.css'

const FooterBox = () => {
  return (
    <div className='mt-11 mr-31'>
        <div id="footerboxhover" className='text-white border border-white w-[15vw] h-[8vh] pt-[15px] pr-[15px] pl-[15px] pb-[15px] flex items-center text-2xl rounded-md mb-5'>
            <IoMdCall className='cursor-pointer'/>
            <div className='text-sm pl-3 pt-1'>
            <h1 className='pb-1 cursor-pointer'>Delhi/NCR:</h1>
            <p>08065423777</p>
        </div>
        </div>

          <div id="footerboxhover" className='text-white border border-white w-[15vw] h-[8vh] pt-[15px] pr-[15px] pl-[15px] pb-[15px] flex items-center text-2xl rounded-md mb-5 '>
            <IoMdCall className='cursor-pointer'/>
            <div className='text-sm pl-3 pt-1'>
            <h1 className='pb-1 cursor-pointer'>Rest of India::</h1>
            <p>08065426666</p>
        </div>
        </div>

          <div id="footerboxhover"  className='text-white border border-white w-[15vw] h-[8vh] pt-[15px] pr-[15px] pl-[15px] pb-[15px] flex items-center text-2xl rounded-md'>
            <FaEarthAfrica className='cursor-pointer'/>
        <div className='text-sm pl-3 pt-1'>
            <h1 className='pb-1 cursor-pointer'>International Patients</h1>
        </div>
        </div>
    </div>
  )
}

export default FooterBox