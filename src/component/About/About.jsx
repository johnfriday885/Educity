import React from 'react'
import './About.css'
import About_img from '../../assets/logo/About_img.jpg'
import play_icon from '../../assets/logo/play_icon.jpg'
const About =() =>{
  return (
    <div className='About'>
        <div className='about-left'></div>
        <div className='about-right'>
            <img src={About_img} alt="" className='About-img'/>
            <img src={play_icon} alt=""  className='play_icon' />
        </div>
        <div className='about-right'>
            <h3>About university</h3>
            <h2>Nurturing Tomorrow Leader Today</h2>
            <p>
            to provide higher education by teaching students a broad range of subjects,
             fostering critical thinking, conducting research to advance knowledge in various fields,
              and preparing individuals for professional careers while contributing to societal development
               through intellectual inquiry and innovation
            </p>
            <p>
            Equipping students with specialized skills relevant to their chosen fields of study,
             preparing them for the workforce. 
            </p>
            <p>
            Contributing to the betterment of society by addressing critical issues through research and community engagement. 
            </p>
        </div>
    </div>
  )
}

export default About