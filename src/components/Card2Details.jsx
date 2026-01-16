import React from 'react'

const Card2Details = (props) => {
  return (
    <div className='rounded-lg w-[25vw] h-[18vh] bg-white mt-2 ml-5 font-medium p-1'>
        <p className='pl-3 pt-5 text-[#57407b] pr-0.5'>{props.desc}</p>
        <button className='pt-7 pl-4 text-[#57407b] cursor-pointer'>Read More</button>
    </div>
  )
}

export default Card2Details