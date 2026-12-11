import React, { useState } from 'react'

const ControlledForm = () => {
   let[uname,setUname] =useState("ram")
   function handleSubmit(event){
    event.preventDefault()
    console.log(uname)
   }
  return (
    <div>
       <h2>Form</h2>
       <form action="" onSubmit={handleSubmit}>
        <input
        type="text"
         name="" 
         id=""
         onChange={(e)=>(setUname(e.target.value))}/>
       </form>
       <button>enter</button>
    </div>
  )
}

export default ControlledForm
