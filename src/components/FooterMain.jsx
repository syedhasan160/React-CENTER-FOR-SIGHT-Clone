import React from 'react'
import FooterCards from './FooterCards'
import img1 from '../assets/footerpic1.png'
import img2 from '../assets/footerpic2.png'
import img3 from '../assets/footerpic3.png'
import FooterBox from './FooterBox'
import FooterBottom from './FooterBottom'

const FooterMain = () => {
  return (
    <>
    <div className='bg-[#3c3c3c] h-full pt-4 flex mt-5'>
        <FooterCards title="Find an Eye Specialist" desc="Find a doctor tool assists you in choosing from our diverse pool of health specialists. Discover better health & wellness by using our doctor ratings & reviews to make your choice" service="Find an eye specialist" img={img1}/>

        <FooterCards title="FLocate Center For Sight" desc="From locating one of our centres across India to booking an appointment, we are just a click away!" img={img2} service="Locate a Centre"/>

        <FooterCards title="Our Specialities" desc="The SMILE laser eye surgery is a short form for Small Incision Lenticular Extraction. It is a highly advanced technology." img={img3} service="See Our All Specialities"/>
          <FooterBox/>
          </div>
          <FooterBottom/>
    </>
  )
}

export default FooterMain
