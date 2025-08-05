import React from 'react'
import Container from "../components/Container"
import Spimg1 from "../assets/Spimg1.png"
import Spimg2 from "../assets/Spimg2.png"
import Spimg3 from "../assets/Spimg3.png"
import Spimg4 from "../assets/Spimg4.png"

const SpecialOffers = () => {
  return (
 <section>
    <Container>
      <div className='py-[100px]' >
        <h2 className='font-dm text-[#262626] text-[39px] font-bold mb-3' >Special Offers</h2>
        <div className='flex gap-5' >
         <div>
             <a href='#'><img  src={Spimg1} alt='#'/></a>
        </div> 
        <div>
            <a href='#'><img  src={Spimg2} alt='#'/></a>
        </div>
        <div>
            <a href='#'><img  src={Spimg3} alt='#'/></a>
        </div>
        <div>
            <a href='#'><img  src={Spimg4} alt='#'/></a>
        </div>
        </div>
      </div>
    </Container>
 </section>
  )
}

export default SpecialOffers