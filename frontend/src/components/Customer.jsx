import React from 'react'
import NavBar from './NavBar'
import { useSelector } from 'react-redux'

function Customer() {
  const user=useSelector(state=>state.user.user)
  return (

    <div>
     <nav>
        <NavBar/>
     </nav>
     <main>
{user.role}
     </main>
    </div>
  )
}

export default Customer
