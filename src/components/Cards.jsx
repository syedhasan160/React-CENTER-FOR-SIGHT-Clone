import React from 'react'
import img1 from '../assets/cardimg.png'

const Cards = (props) => {
  return (
    <div className='mt-4 w-[20vw] p-3 '>
        <div className='min-w-[35vh]'>
        <img className='rounded-t-lg cursor-pointer' src={props.img}alt="" />
        <div className='border border-gray-200 p-2 rounded-b-md'>
        <h1 className='text-[19px] cursor-pointer'>{props.name}</h1>
        <p className='text-[16px] text-gray-500 '>{props.des1}<br/>{props.des2} <br />{props.des3}<br/>{props.des4} <br/>{props.des5}<br />{props.des6}</p>
        </div>
        </div>
    </div>
  )
}

export default Cards