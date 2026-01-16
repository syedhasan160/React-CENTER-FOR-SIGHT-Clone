import React from 'react'
import { FaAngleDown } from "react-icons/fa"
import { Link } from 'react-router-dom'
import '../components/NavDetails.css'

const NavDetails = () => {
  return (
    <div className='h-[45px]'>
      <ul
        id="navdetail"
        className='flex items-center justify-end gap-3 pr-41 h-full w-full bg-gray-100 text-gray-500 text-[12px]'
      >
        <li>
          <Link to="/media" className="hover:text-black">
            Media
          </Link>
        </li>

        <li>
          <Link to="/career" className="hover:text-black">
            Career
          </Link>
        </li>

        <li>
          <Link to="/empanelments" className="hover:text-black">
            Empanelments
          </Link>
        </li>

        <li>
          <Link to="/collaborations" className="hover:text-black">
            Collaborations
          </Link>
        </li>

        <li className='flex items-center gap-3 cursor-pointer'>
          <Link
            to="/investors"
            className="flex items-center gap-2 hover:text-black"
          >
            Investors <FaAngleDown />
          </Link>
        </li>

        <li className='flex items-center gap-3 cursor-pointer'>
          <Link
            to="/education"
            className="flex items-center gap-2 hover:text-black"
          >
            Education & Training <FaAngleDown />
          </Link>
        </li>
        <li>Delhi NCR 0805423777</li>
        <li>Rest of India 08065423666</li>
      </ul>
    </div>
  )
}

export default NavDetails
