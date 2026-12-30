import React, { useState } from 'react'
import { forgetPassword_api } from '../../service/auth'
import { useNavigate } from 'react-router'

function ForgotPage() {
    const navigate= useNavigate()
const [email,setEmail]=useState('')
const [error,setError]=useState('')
const [toast,setToast]=useState('')
const handleSubmit=async(e)=>{
e.preventDefault()
setError('')
setToast('')
if(!email){
    setError('Enter your email')
    return
}
try {
  const res = await forgetPassword_api(email)
  if (!res?.status) {
    setToast(res?.message || 'Unable to send OTP')
    setTimeout(() => setToast(''), 3000)
    return
  }
  navigate('/otp', { state: { email } })
} catch {
  setToast('Unable to send OTP')
  setTimeout(() => setToast(''), 3000)
}
}

  return (
    <main className='min-h-screen w-full bg-slate-50 px-4 flex items-center justify-center'>
          {toast && (
        <div
          role="status"
          className="fixed right-4 top-4 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
     <section className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm'>
        <div className='mb-7'>
          <h1 className='text-2xl font-semibold text-slate-900'>Forgot password?</h1>
          <p className='mt-2 text-sm text-slate-500'>Enter your email and we'll send you a verification code.</p>
        </div>

        <form className='space-y-5' onSubmit={handleSubmit}>
          <div>
            <label htmlFor='email' className='mb-2 block text-sm font-medium text-slate-700'>
              Email address
            </label>
            <input
              id='email'
              type='email'
              placeholder='you@example.com'
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              className='w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200'
            />
           {error&& <p className='text-red-600 text-sm '>{error}</p>}
          </div>

          <button
            type='submit'
            className='w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2'
          >
            Send OTP
          </button>
        </form>
      </section>
    </main>
  )
}

export default ForgotPage
