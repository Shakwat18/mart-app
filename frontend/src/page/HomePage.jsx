import React from 'react'
import Customer from '../components/Customer'
import Owner from '../components/Owner'
import DeliveryMan from '../components/DeliveryMan'
import { useSelector } from 'react-redux'

function HomePage() {
      const user = useSelector((state) => state.user.user)
    
  return (
    <div>
        {user.role== 'customer' && <Customer/>}
        {user.role== 'owner' && <Owner/>}
        {user.role== 'delivery_man' && <DeliveryMan/>}
    </div>
  )
}

export default HomePage
