import React from 'react'
import NavBar from './component/navBar/NavBar'
import Hero from './component/Hero/Hero'
import Programes from './component/programes/programes'
import Title from './component/Title/Title'
import About from './component/About/About'
import Campus from './component/Campus/Campus'
import Testimonials from './component/Testimonials/Testimonials'
import Contact from './component/Contact/Contact'

function App() {
  return (
    <div>
      <NavBar/>
      <Hero/>
      <div className='container'>
        <Title subTitle='our program' Title='what we offer'/>
      <Programes/>
      <About/>
      <Title subTitle='Gallery' Title='campus photos'/>
      <Campus/>
      <Title subTitle='Testimonials' Title='what a student say'/>
      <Testimonials/>
      </div>
      <Title subTitle='Contact Us' Title='Get in touch'/>
      <Contact/>

    </div>
  )
}

export default App