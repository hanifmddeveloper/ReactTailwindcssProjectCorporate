import React from 'react'
import Container from './Container'
import Logo from "../assets/logo.png"

const Header = () => {
  return (
    <section>
        <Container>
       <div className='flex items-center'>
        <div className='' >
        <div>
        <img src={Logo} alt=''/>
        </div>
        </div>
        <div className='mx-auto' >
        <ul className='flex gap-5' >
            <li className='font-dm text-[14px] text-headerColor hover:text-headerHover' ><a href='#'>Home</a></li>
            <li className='font-dm text-[14px] text-headerColor hover:text-headerHover' ><a href='#'>Shop</a></li>
            <li className='font-dm text-[14px] text-headerColor hover:text-headerHover' ><a href='#'>About</a></li>
            <li className='font-dm text-[14px] text-headerColor hover:text-headerHover' ><a href='#'>Contacts</a></li>
            <li className='font-dm text-[14px] text-headerColor hover:text-headerHover' ><a href='#'>Journal</a></li>
        </ul>
        </div>
        </div>
       </Container>
    </section>
  )
}

export default Header