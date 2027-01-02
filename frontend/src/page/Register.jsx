import React, { useState } from 'react'
import { login_api, register_api, session_api } from '../../service/auth'
import {Link, useNavigate, useParams} from 'react-router'
import { useEffect } from 'react'
import {EyeClosed, EyeIcon} from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setUser } from '../components/slice/userSlice'

export default function Register() {
  const {type}=useParams()
  const [form, setform]=useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: ''
  })
const [toast, setToast]=useState()
const [error,setError]=useState('')
const [loginType, setLoginType]=useState(type === 'register' ? 'register' : 'login')
const [Showpassword, setShowPassword]=useState(false)

useEffect(()=>{
setLoginType(type === 'register' ? 'register' : 'login')
},[type])
const navigate= useNavigate()
const dispatch = useDispatch()

const errorMessage = typeof error === 'object' && error !== null
  ? error.message || ''
  : typeof error === 'string'
    ? error
    : ''
  const handleChange=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
    setError('')
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()

    if (loginType === 'register') {
      if (!form.firstName.trim()) {
        return setError('Enter first name')
      }
      if (!form.lastName.trim()) {
        return setError('Enter last name')
      }
      if (!form.role) {
        return setError('Select an account type')
      }
    }
    if (loginType === 'register' || loginType === 'login'){
    if (!form.email.trim()) {
      return setError('Enter email')
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError('Enter a valid email')
    }
    if (!form.password || form.password.length < 8) {
      return setError('Password must be at least 8 characters')
    }}

try {
const payload = {
  ...form,
  firstName: form.firstName.trim(),
  lastName: form.lastName.trim(),
  email: form.email.trim()
}
const res=loginType === 'login' ? await login_api(payload):await register_api(payload)

if (loginType === 'register' && res.status) {
  navigate('/verify-email')
setToast(res.message )

  return
}
if (loginType === 'login' && res.status) {
  const session = await session_api()
  if (!session.status || !session.user) {
    setError(session.message || 'Unable to restore session')
    setToast(session.message || 'Unable to restore session')
    return
  }
  dispatch(setUser(session.user))
  navigate('/')
setToast(res.message )
  return
}
setError(res.message || 'Request failed')
setToast(res.message || 'Request failed')
} catch {
setToast('Unable to connect to the server')
} finally {
setTimeout(() => {
  setToast('')
}, 3000);
}




  }
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 px-4 py-8">
      {toast && (
        <div
          role="status"
          className="fixed right-4 top-4 z-50 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">{loginType.slice(0,1).toUpperCase()+loginType.slice(1)} </h1>
          <p className="mt-1 text-sm text-slate-500">Enter your details to get started</p>
        </div>

       
        {loginType == 'login' &&
          <form className="space-y-4" onSubmit={handleSubmit}>
        
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
              {errorMessage.toLowerCase().includes('email') && (
                           <p className='text-red-700'>{errorMessage}</p>
            )}
          </div>

         
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="flex h-11 w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-slate-900/10">
              <input
                id="password"
                name="password"
                type={Showpassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="At least 8 characters"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                aria-label={Showpassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((pre) => !pre)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
              >
                {!Showpassword ? <EyeIcon size={18} aria-hidden="true" /> : <EyeClosed size={18} aria-hidden="true" />}
              </button>
            </div>
           {errorMessage.toLowerCase().includes('password') && (
                           <p className='text-red-700'>{errorMessage}</p>
            )}
            <Link to={'/forgot-password'} className='text-blue-500 cursor-pointer'>Forgot password?</Link>
          </div>
        

          <button
            type="submit"
            className="h-11 w-full rounded-lg cursor-pointer bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
          >
            Login
          </button>
           <div className='flex justify-center'>
         I don't have a account__<strong className='cursor-pointer text-blue-700' onClick={()=>{navigate('/register'); setLoginType('register')}} > Create Account</strong>
        </div>
        </form>
        }
        {loginType == 'register' &&
         <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-slate-700">
                First name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First name"
                className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
                {typeof error === 'string' && error.toLowerCase().includes('name') && (
              <p className='text-red-700'>{errorMessage}</p>
            )}
            </div>

            <div>
              <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-slate-700">
                Last name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
                {typeof error === 'string' && error.toLowerCase().includes('name') && (
              <p className='text-red-700'>{errorMessage}</p>
            )}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
             {typeof error === 'string' && error.toLowerCase().includes('email') && (
              <p className='text-red-700'>{errorMessage}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="flex h-11 w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 transition focus-within:border-slate-900 focus-within:ring-2 focus-within:ring-slate-900/10">
              <input
                id="password"
                name="password"
                type={Showpassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="At least 8 characters"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                aria-label={Showpassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((pre) => !pre)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20"
              >
                {!Showpassword ? <EyeIcon size={18} aria-hidden="true" /> : <EyeClosed size={18} aria-hidden="true" />}
              </button>
            </div>
           {errorMessage.toLowerCase().includes('password') && (
                           <p className='text-red-700'>{errorMessage}</p>
            )}  
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-slate-700">Account type</legend>
            <div className="grid grid-cols-3 gap-2">
              {['retailer', 'customer', 'delivery_man'].map((role) => (
                <label
                  key={role}
                  className="cursor-pointer rounded-lg border border-slate-300 px-2 py-2.5 text-center text-xs font-medium text-slate-600 transition has-[:checked]:border-slate-900 has-[:checked]:bg-slate-900 has-[:checked]:text-white"
                >
                  <input type="radio" name="role" value={role} onChange={handleChange} className="sr-only"  />
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </label>
              ))}
            </div>
            {errorMessage.toLowerCase().includes('account type') && (
              <p className='mt-1 text-red-700'>{errorMessage}</p>
            )}
          </fieldset>

          <button
            type="submit"
            className="h-11 w-full rounded-lg bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
          >
            Create account
          </button>
           <div className='flex justify-center'>
         I have a account  <strong className='cursor-pointer text-blue-700' onClick={()=>{navigate('/login'); setLoginType('login')}} > Login</strong>
        </div>
        </form>
        }
       
      </div>
    </div>
  )
}
