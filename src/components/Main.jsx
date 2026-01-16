import React from 'react'
import img from '../assets/MainPic.png'
import '../components/Main.css'

const Main = () => {
  return (
    <div className='flex justify-between'>
      <div className='mt-16 ml-38'>
        <h1 className='text-[54px] text-[#333333]'>Welcome to Centre For Sight
        </h1>
        <h1 className='text-[18px] mt-3 text-[#333333]'>India's Leading Eye Care Network
        </h1>
        <div className='mt-12 text-[30px] flex font-bold gap-20'>
          <li>30<br /><span className='text-[14px] flex font-bold'>Year of Trust</span></li>
          <li>30+<br /><span className='text-[14px] flex font-bold'>Cities</span></li>
          <li>90+<br /><span className='text-[14px] flex font-bold'>Eye Care Centres</span></li>
          <li>350+<br /><span className='text-[14px] flex font-bold'>Doctors</span></li>
        </div>
        <div className='overflow-hidden rounded-md py-3 mt-3 border border-[#43368b] h-[51px] w-[420px]'>
          <span className='font-semibold text-lg rounded-xs p-3 mt-3 border-[#43368b] bg-gray-200 border-r'>+91</span>
          <input className='font-semibold text-lg w-[1005] placeholder:pl-4 border-none outline-none pl-4' type='tel' placeholder='Contact Number' />
        </div>
        {/* <button>Request a CallBack</button> */}
        <h1 className='mt-3 text-[#3b237b] font-bold text-[14px]'>Too book an appointment</h1>
      </div>
      <div>
        <img className='overflow-hidden' src={img} alt=""  width={645}/>
      </div>
    </div>
  )
}

export default Main