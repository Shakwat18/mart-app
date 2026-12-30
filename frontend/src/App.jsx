import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Register from './page/Register'
import VerifyEmailPage from './page/VerifyEmailPage'
import ForgotPage from './page/ForgotPage'
import PageNotFound from './page/Page-Not-found'
import OTPpage from './page/OTPpage'
import ResetPasswordPage from './page/ResetPasswordPage'
import useUser from './components/hooks/userHook'
import { useSelector } from 'react-redux'
import { Home } from 'lucide-react'
export default function App() {
  useUser()
  const {user}=useSelector(state=> state)
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={user ?<Home/>:<Navigate to={'/login'}/>}/>
      <Route path='/:type' element={user ?<Navigate to={'/'}/>:<Register/>}/>
      <Route path='/forgot-password' element={<ForgotPage/>}/>
      <Route path='/verify-email' element={<VerifyEmailPage/>}/>
      <Route path='/otp' element={<OTPpage/>}/>
      <Route path='/reset-password' element={<ResetPasswordPage/>}/>

      {/* wrong route */}
      <Route path='/*' element={<PageNotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}
