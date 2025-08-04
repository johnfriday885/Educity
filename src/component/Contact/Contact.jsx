import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/logo/msg_icon.jpg'
import mail_icon from '../../assets/logo/mail_icon.jpg'
import Phone_icon from '../../assets/logo/Phone_icon.jpg'
import location_icon from '../../assets/logo/location_icon.jpg'
import Arrow from '../../assets/logo/Arrow.jpg'

function Contact() {
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a message <img src={msg_icon} alt="" /></h3>
        <p>
          feel free to reach out throuh contact form or fin our contact
          information below. your favourite, question, and suggestion
          are inportant to us as we strive to provide exceptional service
          to our university community.
        </p>
        <ul>
          <li><img src={mail_icon} alt="" />Email: fridayjohnarigu@gmail.com</li>
          <li><img src={Phone_icon} alt="" />Phone: 08026913177</li>
          <li><img src={location_icon} alt="" />Address: Behind high grace school jankawa, masaka</li>
        </ul>
      </div>
      <div className="contact-col">
        <form>
          <label>Your Name</label>
          <input type="text" name="name" id="" placeholder='Enter your name' 
          required/>
          <label>Phone  Number</label>
          <input type="text" name="Phone" id="" placeholder='Enter your mobile Number' required/>
          <label>Write your message</label>
          <textarea name="message" rows='6' placeholder='ENter your mssage' required></textarea>
          <button type='Submit' className='btn dark-btn'>submit <img src={Arrow} alt="" /></button>
        </form>
        <span></span>
      </div>
    </div>
  )
}

export default Contact