import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './page/Register'
import VerifyEmailPage from './page/VerifyEmailPage'
import ForgotPage from './page/ForgotPage'
import PageNotFound from './page/Page-Not-found'
export default function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/:type' element={<Register/>}/>
      <Route path='/forgot-password' element={<ForgotPage/>}/>
      <Route path='/verify-email' element={<VerifyEmailPage/>}/>

      {/* wrong route */}
      <Route path='/*' element={<PageNotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}
