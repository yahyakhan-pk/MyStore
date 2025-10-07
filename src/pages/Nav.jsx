import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Category from '../components/Category'
import AllProduct from '../components/AllProduct'


function Nav() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <Navbar setSearchTerm={setSearchTerm}/>
      <Hero/>
      <Category searchTerm={searchTerm}/>
      <AllProduct/>
    </div>
  )
}

export default Nav
