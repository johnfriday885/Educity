import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/logo/next_icon.jpg'
import back_icon from '../../assets/logo/back_icon.jpg'
import user_1 from '../../assets/logo/user_1.jpg'
import user_2 from '../../assets/logo/user_2.jpg'
import user_3 from '../../assets/logo/user_3.jpg'
import user_4 from '../../assets/logo/user_4.jpg'

function Testimonials() {

  const slider = useRef();
  let tx = 0;

const slideForward = ()=>{
  if(tx > -50){
    tx -=25;
  }
  slider.current.style.transform = `translateX(${tx}%)`
  
}
const slidebackward = ()=>{
  if(tx < 0){
    tx +=25;
  }
  slider.current.style.transform = `translateX(${tx}%)`

}

  return (
    <div className='testimonials'>
        <img src={next_icon} alt="" className='next-Btn' onClick={slideForward}/>
        <img src={back_icon} alt="" className='back-Btn' onClick={slidebackward}/>
        <div className="slider">
            <ul ref={slider}>
              <li>
                <div className='slide'>
                  <div className="user_infor">
                    <img src={user_1} alt="" />
                    <div>
                      <h3>Williams Jakson 1</h3>
                      <span>Edusity, USA</span>
                    </div>
                  </div>
                  <p>
                  Choosing to pursue my degree at Edusity was one of
                  the best decision i have ever made. the supportive community,
                  state-of-the-art facilities, and commitmend to academic excllence
                  have truly exceeded my expectations
                </p>
                  </div>
              </li>
              <li>
                <div className='slide'>
                  <div className="user_infor">
                    <img src={user_2} alt="" />
                    <div>
                      <h3>JOHN HENRY 2</h3>
                      <span>Edusity, RUSSIANS</span>
                    </div>
                  </div>
                  <p>
                  Choosing to pursue my degree at Edusity was one of
                  the best decision i have ever made. the supportive community,
                  state-of-the-art facilities, and commitmend to academic excllence
                  have truly exceeded my expectations
                </p>
                  </div>
              </li>
              <li>
                <div className='slide'>
                  <div className="user_infor">
                    <img src={user_3} alt="" />
                    <div>
                      <h3>DANIEL RUGER 3</h3>
                      <span>Edusity, GHANA</span>
                    </div>
                  </div>
                  <p>
                  Choosing to pursue my degree at Edusity was one of
                  the best decision i have ever made. the supportive community,
                  state-of-the-art facilities, and commitmend to academic excllence
                  have truly exceeded my expectations
                </p>
                  </div>
              </li>
              <li>
                <div className='slide'>
                  <div className="user_infor">
                    <img src={user_4} alt="" />
                    <div>
                      <h3>WILLIAM MORGAN 4</h3>
                      <span>Edusity, NIGERIAN</span>
                    </div>
                  </div>
                  <p>
                  Choosing to pursue my degree at Edusity was one of
                  the best decision i have ever made. the supportive community,
                  state-of-the-art facilities, and commitmend to academic excllence
                  have truly exceeded my expectations
                </p>
                  </div>
              </li>
            </ul>
                </div>
                </div>
                
  )
}
export default Testimonials