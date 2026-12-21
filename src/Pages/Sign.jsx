import React, { useState } from 'react'
import {  useNavigate } from 'react-router'

function Sign() {
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')

    const navigate = useNavigate()

    function submit (e){
      e.preventDefault()
        

        const user ={
          name: name,
          email:email,
          password:password
        }
        localStorage.setItem('user',JSON.stringify(user))
        navigate('/login')
    }

  return (
    <div>
      <form onSubmit={submit}>
        <label>Name:</label>
        <input type='text' 
        required
        value={name}
        onChange={(e)=>setName(e.target.value)}/>
        <br/>

        <label>Email:</label>
        <input type='email' required
        value={email}
        onChange={(e)=>setEmail(e.target.value)}/>  <br/>

        <label>Password:</label>
        <input type='password' 
        required
        value={password}
        minLength={6}
        onChange={(e)=>setPassword(e.target.value)}/>  <br/>

        <button 
        type='submit'
        onClick={()=>submit()}
          >submit</button>

          </form>
        
    </div>
  )
}

export default Sign