import React from 'react'
import { FaHome, FaRegCalendarAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';  // <-- import Link
import '../components/NavBar.css'

const NavBar = () => {
  return (
    <div className='sticky top-0 bg-[#3b237b] h-[61px] w-full flex items-center justify-between text-white'>
      
      <div> 
        <ul id="navbar" className='flex items-center gap-10 pl-35 text-[14px] font-semibold hover:cursor-pointer'>
          <li className='text-[29px] pl-5 pr-5'>
            <Link to="/"><FaHome className='text-white'/></Link> {/* Home link */}
          </li>
          <li>
            <Link to="/findeye" className='text-white'>Find an Eye Specialist</Link>
          </li>
          <li>
            <Link to="/special" className='text-white'>Specialities</Link>
          </li>
          <li>
            <Link to="/locate" className='text-white'>Locate a Centre</Link>
          </li>
          <li>
            <Link to="/aboutus" className='text-white'>About Us</Link>
          </li>
          <li>
            <Link to="/blog" className='text-white'>Our Blog</Link>
          </li>
        </ul>
      </div>

      <div className='bg-[#ffcb06] text-[#3b237b] font-semibold mr-41 h-full flex items-center p-2 gap-3 border border-[#3b237b] hover:cursor-pointer text-[15px]'>
        <span><FaRegCalendarAlt size={21}/></span>
        <Link to="/book" className='text-[#3b237b]'>BOOK AN APPOINTMENT</Link>
      </div>
      
    </div>
  )
}

export default NavBar
