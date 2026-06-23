import React from 'react'
import { LeftContain } from './LeftContain'
import RightContain from './RightContain'
const Page1Contain = (props) => {
  return (
    <div className = "bg-white py-3 px-18 h-[90vh] flex gap-8">
      <LeftContain/>
      <RightContain users = {props.users}/>
    </div>
  )
}

export default Page1Contain
