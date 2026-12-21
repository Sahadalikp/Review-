import React from 'react'
import { Route, Routes } from 'react-router'
import LoginPage from '../Pages/LoginPage'
import Sign from '../Pages/Sign'
import Dashbord from '../Pages/Dashbord'

function Rout() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Sign/>}/>
            <Route path='/login' element = {<LoginPage/>}/>
            <Route path='/dashboard' element ={<Dashbord/>}/>
        </Routes>
    </div>
  )
}

export default Rout