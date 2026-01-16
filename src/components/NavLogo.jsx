import React from 'react'
import '../components/NavLogo.css'
import { FaEarthAmericas } from "react-icons/fa6";
import { FaRegBuilding } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const NavLogo = () => {
  const navigate = useNavigate();

  return (
    <div onClick={()=>{
      navigate("/")
    }} className='pl-40 h-[92px] w-full flex items-center justify-between'>
        <div><img src="https://www.centreforsight.net/wp-content/uploads/2025/02/cfs-logo-mob.svg" alt="" width={140} height={70} className='cursor-pointer'/>
    </div>

        <div className='flex items-center gap-10 pr-41 text-[#43368b] font-bold text-[14px]'>

        <li id="logotext1" className='border border-gray-300 px-3 py-4 flex items-center gap-2 rounded-sm hover:border hover:border-[#43368b] transition-all delay-100 '><span><FaEarthAmericas /></span>International Patients</li>
       
        <li id="logotext2" className='border border-gray-300 px-3 py-4 flex items-center gap-2 rounded-sm hover:border hover:border-[#43368b] transition-all delay-100'><span><FaRegBuilding/></span>Locate a Center</li>
        </div>

    </div>
  )
}

export default NavLogo