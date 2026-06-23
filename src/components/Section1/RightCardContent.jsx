import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className ="absolute top-0 left-0 w-full h-full p-6 flex flex-col justify-between">
 <h1 className="bg-white h-10 w-10 flex justify-center items-center text-black p-2 rounded-full">{props.id+1}</h1>
 <div>
 <p className='text-sm leading-normal text-white '>{props.intro}
    
 </p>
 
 <div className='flex justify justify-between'>
    <button className='bg-blue-600 text-white font-medium px-7 py-3 rounded-full text-lg'>{props.tag}</button>
    <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full text-lg'>
      <i className="ri-arrow-right-line"></i>
    </button>
    </div>
    </div>
    </div>
  )
}

export default RightCardContent
