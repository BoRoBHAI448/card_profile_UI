import React from 'react'
import Navbar from './Navbar'
import Page1Contain from './Page1Contain'

const Section1 = (props) => {
  return (
    <div className="h-screen w-full bg-white-300">
      <Navbar/>
      <Page1Contain users = {props.users}/>
    </div>
  )
}

export default Section1
