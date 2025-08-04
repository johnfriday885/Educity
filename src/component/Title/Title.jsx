import React from 'react'
import './Title.css'

const Title = ({subTitle, Title}) => {
  return (
    <div className='Title'>
        {/* props method */}
        <p>{subTitle}</p>
        <h2>{Title}</h2>
        {/* <p>our program</p>
        <h2>what we offer</h2> */}
    </div>
  )
}

export default Title