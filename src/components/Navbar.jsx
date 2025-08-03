import React from 'react'
import Container from './Container'
import { FaBarsStaggered } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearchSharp } from "react-icons/io5";

const Navbar = () => {
  return (
     <section className='bg-[rgba(118,118,118,0.06)] py-7' >
        <Container>
            <div className='flex' >
               <div className='w-1/4' >
               <div className='flex gap-2 items-center' >
                  <FaBarsStaggered />
                  <h3>Shop by Category</h3>
               </div>
               </div>
               <div className='w-2/4' >
               <div className='relative' >
                <input className='w-full border-2 border-[#262626]  py-3 px-3 rounded-full bg-[#fff]' type='search' placeholder='Search Products' />
                <div className='absolute top-[40%] right-5 translate-Y-[-40%]'>
                <IoSearchSharp />  
                </div>
               </div>
               </div>
               <div className='w-1/4' >
               <div className='flex justify-end gap-3' >
                <div className='flex gap-3' >
                 <FaUserAlt />
                 <MdArrowDropDown />
                </div>
                <div className='' >
                  <FaCartShopping />
                </div>
               </div>
               </div>
            </div>
        </Container>
     </section>
)
}

export default Navbar