import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { verifyEmail_api } from '../../service/auth'

function VerifyEmailPage() {
    const [searchParams] = useSearchParams();

    const token = searchParams.get('token')
    const email = searchParams.get('email')
    const [toast, setToast] = useState()
    const verificationKey = useRef(null)
    
    useEffect(() => {
      if (!email || !token) return

      const requestKey = `${email}:${token}`
      if (verificationKey.current === requestKey) return
      verificationKey.current = requestKey

      const verifyEmail = async () => {
        const res = await verifyEmail_api(email, token)
        setToast(res?.message)
        setTimeout(() => setToast(''), 30000)
      }

      verifyEmail()
    }, [email, token])
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4 py-10">
       {toast && (
        <div
          role="status"
          className="absolute right-4 top-4 z-50 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
      <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-indigo-200/50 blur-3xl" />

     

      <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/80 bg-white/90 p-8 text-center shadow-2xl shadow-blue-900/10 backdrop-blur-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <svg
            aria-hidden="true"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h1 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl">
          Email Verification
        </h1>
        <p className="mb-8 text-sm leading-6 text-slate-500">
          {toast|| 'Verifying your email address...'}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/login"
            className="flex-1 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Go to Login
          </a>
          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
          >
            Open Mail
          </a>
        </div>
      </section>
    </main>
  )
}

export default VerifyEmailPage
