import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const App = () => {
  const users = [
    {
      img:"https://images.unsplash.com/photo-1761638078977-d5490ddca251?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      ,intro :"I am very satisfied with the services provided. The team was responsive and helpful throughout the process.",
      tag:"Bekar"
    },
    {
     img:"https://plus.unsplash.com/premium_photo-1781045230616-8fe522a552da?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8",
     intro :"I am very satisfied with the services provided. The team was responsive and helpful throughout the process.",
     tag:"Satisfied"
    },
    {
 img:"https://images.unsplash.com/photo-1773332611574-d73d8f5cea36?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNXx8fGVufDB8fHx8fA%3D%3D",
     intro :"I am not satisfied with the services provided. The team was unresponsive and unhelpful throughout the process.",
     tag:"Underserved"
    },
    {
 img:"https://plus.unsplash.com/premium_photo-1688572454849-4348982edf7d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNHx8fGVufDB8fHx8fA%3D%3D",
     intro :"I am underbanked and need assistance with my financial needs.",
     tag:"Underbanked"
    }
  ]
  return (
    <div>
      <Section1 users = {users}/>
      <Section2 />
    </div>
  )
}

export default App
