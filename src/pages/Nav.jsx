import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Category from '../components/Category'


function Nav() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <Navbar setSearchTerm={setSearchTerm}/>
      <Hero/>
      <Category searchTerm={searchTerm}/>
    </div>
  )
}

export default Nav
