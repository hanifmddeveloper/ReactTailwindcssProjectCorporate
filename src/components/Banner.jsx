import React from 'react'
import Container from "../components/Container"
import Ban from "../assets/ban.png"

const Banner = () => {
  return (
   <section>
    <Container>
        <div className='' >
           <a href='#'><img src={Ban} alt=''/></a>
        </div>
    </Container>
   </section>
    
  )
}

export default Banner