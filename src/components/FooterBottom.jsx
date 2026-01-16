import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
import '../components/FooterBottom.css'
import { Link } from 'react-router-dom';

const FooterBottom = () => {
  return (
    <>
    <div className='bg-[#3c3c3c] h-full text-white flex justify-between'>
        <div className='ml-35 pt-10 text-sm font-semibold'>
          <div className='w-[70vw]'>
          <hr className='text-gray-600 pb-5 w-[82vw]' />
          </div>
          <ul id="footernav"  className='flex gap-9'>
            <Link to="/aboutus"><li >About US</li></Link>
            <Link to="/findeye" ><li>Eye Specialists Near Me</li></Link>
            <Link><li>Eye Hospitals in India</li></Link>
            <Link><li>News and Media</li></Link>
            <Link to="/blog"><li>Blog</li></Link>
            <Link><li>Get In Touch</li></Link>
            <Link><li>Planet Lasik</li></Link>
          </ul>
        </div>
        <div className='flex pt-15 gap-7 pr-31 text-xl'>
            <a className='text:bg-black' href="https://github.com/syedhasan160"><FaGithub title='follow on github'/></a>
            <a className="hover:text-blue-500" href="www.linkedin.com/in/syed-hasan-murtuza-abbas-57b035275"><FaLinkedin title='connect with us on LinkedIn'/></a>
            <a className='hover:text-red-400' href="https://www.instagram.com/__hassan.18?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="><IoLogoInstagram title='follow us on Instagram'/></a>
        </div>
    </div>
    <div className='pl-35 bg-[#3c3c3c] text-gray-300 pt-9'>
         <h1 className='cursor-pointer inline-block'>View SiteMap</h1>
         <h1 className='pt-9 pb-6 cursor-pointer'>Browse All Specialties +</h1>
    </div>
    </>
  )
}

export default FooterBottom