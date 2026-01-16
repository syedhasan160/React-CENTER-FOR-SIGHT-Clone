import React from 'react'
import Cards2 from './Cards2'
import Card2Details from './Card2Details'
import pic1 from '../assets/pic1.png'
import pic2 from '../assets/pic2.png'
import pic3 from '../assets/pic3.png'
import pic4 from '../assets/pic4.png'
import pic5 from '../assets/pic5.png'
import pic6 from '../assets/pic6.png'
import pic7 from '../assets/pic7.png'
import pic8 from '../assets/pic8.png'
import pic9 from '../assets/pic9.png'
import pic10 from '../assets/pic10.png'


const Card2Section = () => {
  return (
    <div className='bg-[#f7f7f7] h-[158vh]'>
        <div className='ml-35 mr-35 h-screen'>
            <h1 className='text-[35px]  text-[#3b237b] pt-8 pl-3'>Hear It From Our Happy Patients</h1>
            <div className='ml-2 flex gap-38'>
            <Cards2 pic={pic1} name="Virender Sehwag" title="Former Indian Cricketer"/>
            <Cards2 pic={pic2} name="Abhaya Gupta" title="Chief Visionary Officer"/>
            <Cards2 pic={pic3} name="Shri H.D. Deve Gowda" title="Former Indian Cricketer"/>
            </div>
            <div className='flex p-1'>
            <Card2Details desc="I Think I have seen the Best Eye Hospital with all facilities. My all wishes with Centre for Sight."/>
            <Card2Details desc="We’ve been consulting Centre for Sight for over a decade." />
            <Card2Details desc="Highly appreciable of highest quality of care centre."/>
            </div>
             <div className='ml-2 flex gap-38'>
            <Cards2 pic={pic4} name="Shri. Shivraj Patil" title="Former Union Home Minister" desc="I Think I have seen the Best Eye Hospital with all facilities. My all wishes with Centre for Sight"/>
            <Cards2 pic={pic5} name="Bipasha Basu" title="Actress"/>
            <Cards2 pic={pic6} name="Rj Krutika" title="Radio jockey"/>
            </div>
              <div className='flex'>
            <Card2Details desc="Very Modern, Very Well equipped. One should say ultramodern."/>
            <Card2Details desc="Seven years back, I used to wear eyeglasses & contact lenses."/>
            <Card2Details desc="I am feeling very light and relaxed after the surgery."/>
            </div>
            <div className='ml-2 flex gap-48'>
            <Cards2 pic={pic7} name="Jas Arora" title="Model and Actor"/>
            <Cards2 pic={pic8} name="Smt. Meira Kumar" title="Former Lok Sabha Speaker"/>
            <Cards2 pic={pic9} name="Shri V.P Singh" title="Former Prime Minister of India" />
            </div>
              <div className='flex'>
            <Card2Details desc="When it comes to my eyes, I trust only the very best."/>
            <Card2Details desc="Dr. Mahipal Singh Sachdev, his wife and his team of doctors and para medicos are excellent."/>
            <Card2Details desc="At Centre for Sight hospital, the doctors and staff are very cooperative under the very talented Dr. Mahipal."/>
            </div>
            <div>
            <Cards2 pic={pic10} name="BN Sharma" title="IG (Retd.), BSF" />
            </div>
            <div>
            <Card2Details desc="I got my cataract surgery at Centre For Sight. I find it the best for eyes care, well equipped"/>
            </div>
        </div>
    </div>
  )
}

export default Card2Section