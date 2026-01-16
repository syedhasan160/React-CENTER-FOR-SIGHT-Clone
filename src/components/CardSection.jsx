import React from 'react'
import Cards from './Cards'
import img1 from '../assets/cardimg.png'
import img2 from '../assets/cardimg2.png'
import img3 from '../assets/cardimg3.png'
import img4 from '../assets/cardimg4.png'
import img5 from '../assets/cardimg5.png'
import img6 from '../assets/cardimg6.png'
import img7 from '../assets/cardimg7.png'
import img8 from '../assets/cardimg8.png'

const CardSection = () => {
  return (
    <div className='ml-35 mr-35 h-100vh'>
        <h1 className='text-[#3a237be8] text-[35px] mt-0.5 font-semibold ml-2'>Our Eye Care Specialities</h1>

          <div className='flex shrink-0'>

        <Cards img={img1} name="Cataract Eye Surgery" 
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>
        

        <Cards img={img2} name="Smart Surface LASIK"  
        des1="A no-touch, flapless laser procedure" 
        des2="that reshapes the cornea’s surface" 
        des3="for enhanced clarity and faster"
        des4="healing." 
        des5=""
        des6=""/>


        <Cards img={img6} name="LASIK Surgery: Everything You Need to Know"  
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>

        <Cards img={img4} name="PRK (Photorefractive Keratectomy)" 
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>
          </div>

        <div className='flex'>
        <Cards img={img5} name="Trans PRK (Transepithelial PRK)"  
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision."
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>

        <Cards img={img3} name="Custom Eyes LASIK"  
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>

        <Cards img={img7} name="SMILE Eye Surgery"  
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" des6="lifestyle needs"/>


        <Cards img={img8} name="Contoura Vision Surgery"  
        des1="Experience swift and outpatient" 
        des2="procedure for a sharp, bright vision." 
        des3="The clouded lenses are removed and" 
        des4="replaced with artificial lenses that" 
        des5="individuals may choose as per their" 
        des6="lifestyle needs"/>
        </div>
        <div className='text-center'>
        <button className='font-semibold mt-[22px] mb-8 px-6 py-2 rounded-sm text-white bg-[#3b237b] text-center hover:bg-[#7765a7]'>Load More</button>
        </div>

    </div>
  )
}

export default CardSection