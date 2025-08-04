import React from 'react'
import './Campus.css'
import gallery_1 from '../../assets/logo/gallery_1.jpg'
import gallery_2 from '../../assets/logo/gallery_2.jpg'
import gallery_3 from '../../assets/logo/gallery_3.jpg'
// import gallery_4 from '../../assets/logo/gallery_4.jpg'
import arrow from '../../assets/logo/arrow.jpg'
function Campus() {
  return (
    <div className='campus'>
      <div>
        <img src={gallery_1} alt="" />
        <img src={gallery_2} alt="" />
        <img src={gallery_3} alt="" />
        {/* <img src={gallery_4} alt="" /> */}
      </div>
      <button className='btn dark-btn'>See More Here <img src={arrow} alt="" /></button>
    </div>
  )
}

export default Campus