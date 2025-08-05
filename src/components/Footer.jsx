import React from 'react'
import Container from "../components/Container"
import FooterLogo from "../assets/footerLogo.png"
import { FaFacebookF } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";


const Footer = () => {
  return (
    <section>
        <Container>
         <div className=' bg-[#F5F5F3] py-[30px] flex' >
            <div className='w-1/5' >
                <h1 className='font-dm text-[16px] font-bold' >MENU</h1>
                <div className='' >
                 <ul className='py-5' >
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3' ><a href='#'>Home</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3' ><a href='#'>Shop</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3 ' ><a href='#'>About</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3 ' ><a href='#'>Contact</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3 ' ><a href='#'>Journal</a></li>
                 </ul>
                </div>
               
            </div>
            <div className='w-1/5' >
            <h1 className='font-dm text-[16px] font-bold' >SHOP</h1>
                <div className='' >
                 <ul className='py-5' >
                    <li className=' font-dm text-[14px] text-[#6D6D6D]  mb-3 ' ><a href='#'>Category 1</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D]  mb-3 ' ><a href='#'>Category 2</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D]  mb-3 ' ><a href='#'>Category 3</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D]  mb-3 ' ><a href='#'>Category 4</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D]  mb-3 ' ><a href='#'>Category 5</a></li>
                  
                 </ul>
                </div>
            </div>
            <div className='w-1/5' >
            <h1 className='font-dm text-[16px] font-bold' >HELP</h1>
                <div className='' >
                 <ul className='py-5' >
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3  ' ><a href='#'>Privacy Policy</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3  ' ><a href='#'>Terms & Conditions</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3  ' ><a href='#'>Special E-shop</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3  ' ><a href='#'>Shipping</a></li>
                    <li className=' font-dm text-[14px] text-[#6D6D6D] mb-3  ' ><a href='#'>Secure Payments</a></li>
                </ul>
                </div>        
            </div>
            <div className='w-2/5' >
            <h2 className='font-dm text-[16px] font-bold text-[#262626]' >(052) 611-5711</h2>
            <h3 className='font-dm text-[16px] font-bold text-[#262626]' >company@domain.com</h3>
            <p className='font-dm text-[14px] text-[#6D6D6D]' >575 Crescent Ave. Quakertown, PA 18951</p>
            </div>
            <div className='w-1/5 ' >
            <img  src={FooterLogo} alt='#'/>
            </div>
             </div>
         <div className='flex gap-5 mb-5 bg-[#F5F5F3]' >
          <FaFacebookF />
          <FaLinkedinIn />
          <CiInstagram />
         </div>
        
        </Container>
    </section>
  )
}

export default Footer