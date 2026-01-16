import React from 'react'

const Cards3 = (props) => {
  return (
    <div className='bg-white h-[screen] w-[40vw] rounded-lg'>
        <div className='flex'>
            <img src={props.img} alt="" width={150} className='rounded-lg cursor-pointer'/>
        <div >
          <h1 className='text-lg p-4 cursor-pointer'>{props.title}</h1>
          <button className='bg-[#3b237b] text-white py-2 px-5 rounded-md ml-4 cursor-pointer'>Read More</button>
        </div>
        </div>
    </div>
  )
}

export default Cards3