import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className="shrink-0 rounded-3xl relative w-80 h-full overflow-hidden">
    <img className='h-full w-full object-cover' src={props.img} alt="Right Card" />
    <RightCardContent id = {props.id} tag = {props.tag} intro = {props.intro}/>
    
    </div>
  )
}

export default RightCard 
