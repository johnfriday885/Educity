import React from 'react'
import './Hero.css'
import arrow from '../../assets/logo/arrow.jpg'

function Hero() {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>we ensure better education for better world</h1>
        <p>
          our cutting-edge curriculum is designe to empower studends
          with the knowledge,skills, and experiences needed to excel in 
          the dynamic field of education</p>
        <button className='btn'>explore more <img src={arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero