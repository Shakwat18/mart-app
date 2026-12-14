import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './page/Register'
export default function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/register' element={<Register/>}/>
    </Routes>
    </BrowserRouter>
  )
}
