import React from 'react'
import { FaUserDoctor } from "react-icons/fa6";

const FooterCards = (props) => {
    console.log(props.img)
  return (
    <div className='text-white ml-35 mr-2 w-[20.5vw] mt-6'>
        <div >
        <img src={props.img} alt="" className='cursor-pointer'/>
        </div>
        <h1 className='text-xl mt-4 font-semibold cursor-pointer'>{props.title}</h1>
        <p className='text-[0.8rem] mt-3'>{props.desc}</p>
        <p className='mt-4 underline cursor-pointer hover:decoration-yellow-500 underline-offset-6 text-sm font-bold'>{props.service}</p>
    </div>
  )
}

export default FooterCards