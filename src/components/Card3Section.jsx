import React from 'react'
import Cards3 from './Cards3'
import img2 from '../assets/redimg.png'
import img1 from '../assets/originalpic1.png'


const Card3Section = () => {
  return (
    <div className='pb-18  h-full bg-[#f7f7f7]'>
      <h1 className='ml-35 pt-7 text-[#3b237b] text-4xl'>Latest News And Announcements</h1>
      <div className='mt-13 rounded-lg ml-35  gap-8 flex'>
      <Cards3 title="भारत की नेत्र-चिकित्सा प्रणाली में इनोवेशन और किफायती समाधान की जरुरत : डॉ. सचदेव" img={img1}/>
      <Cards3 title="IIRSI 2025 To Convene Global Experts To Shape The Future Of Implant And Refractive Surgery" img={img1}/>
      </div>
        <div className='mt-13 rounded-lg ml-35  gap-8 flex'>
      <Cards3 title="रोशनी का त्योहार मनाएं, पर अपनी नज़रों की हिफ़ाज़त करें" img={img2}/>
      <Cards3 title="रोशनी की दिवाली में अंधकार से सावधान! आंखों की सुरक्षा पर दें ध्यान, पटाखों से चोटें बढ़ा रहीं खतरा" img={img2}/>
      </div>
    </div>
  )
}

export default Card3Section