import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import SignUp from '../pages/SignUp'
import Nav from '../pages/Nav'
import CreateProduct from '../components/CreateProduct'
import AllProduct from '../components/AllProduct'

function Router() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/nav' element={<Nav/>}/>
        <Route path='/createproduct' element={<CreateProduct/>}/>
        <Route path='/allproduct' element={<AllProduct/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default Router
