import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './page/Register'
import VerifyEmailPage from './page/VerifyEmailPage'
import ForgotPage from './page/ForgotPage'
import PageNotFound from './page/Page-Not-found'
import OTPpage from './page/OTPpage'
import ResetPasswordPage from './page/ResetPasswordPage'
import useUser from './components/hooks/userHook'
export default function App() {
  useUser()
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/:type' element={<Register/>}/>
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
