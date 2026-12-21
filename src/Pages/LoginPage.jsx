import React, { useState } from 'react'
import { useNavigate } from 'react-router'

function LoginPage() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  function login(e) {
    e.preventDefault()

    const user = JSON.parse(localStorage.getItem('user'))

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      
      navigate('/dashboard')
    } else {
     
    }
  }

  return (
    <div>
      <form onSubmit={login}>

        <label>Email:</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <label>Password:</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default LoginPage