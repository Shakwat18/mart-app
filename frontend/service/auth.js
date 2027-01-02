
export const register_api = async (payload) => {
  const res = await fetch(`http://localhost:3000/api/auth/register`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
const data =await res.json()
  return data
}
export const login_api = async (payload) => {
  const res = await fetch(`http://localhost:3000/api/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
const data =await res.json()
  return data
}
export const verifyEmail_api = async (email,token) => {
  const res = await fetch(`http://localhost:3000/api/auth/verifyEmail?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`, {
    method: 'GET'
  })
const data =await res.json()
  return data
}
export const verifyOTP_api = async (email,otp) => {
  const res = await fetch(`http://localhost:3000/api/auth/verifyOTP?email=${email}&otp=${encodeURIComponent(otp)}`, {
    method: 'POST',

  })
  const text = await res.text()

  try {
    return text ? JSON.parse(text) : { status: false, message: 'Empty server response' }
  } catch {
    return { status: false, message: 'Server returned a non-JSON response', error: text }
  }
}
export const forgetPassword_api = async (email) => {
  const res = await fetch(`http://localhost:3000/api/auth/forgetPassword`, {
    method: 'POST',
    headers:{
      'content-type':'application/json'
    },
    body: JSON.stringify({ email })
  })
  const text = await res.text()

  try {
    return text ? JSON.parse(text) : { status: false, message: 'Empty server response' }
  } catch {
    return { status: false, message: 'Server returned a non-JSON response', error: text }
  }
}
export const resetPassword_api = async (password,email) => {
  const res = await fetch(`http://localhost:3000/api/auth/resetPassword`, {
    method: 'PATCH',
    headers:{
      'content-type':'application/json'
    },
    body: JSON.stringify({ password,email })
  })
  const text = await res.text()

  try {
    return text ? JSON.parse(text) : { status: false, message: 'Empty server response' }
  } catch {
    return { status: false, message: 'Server returned a non-JSON response', error: text }
  }
}


export const session_api=async()=>{
  const res = await fetch(`http://localhost:3000/api/auth/session`,{
    credentials:'include'
  })
  const data= await res.json()
  if (!res.ok) {
    return { status: false, message: data.message || 'Unable to load session' }
  }
  return data
}

export const logOut_api=async()=>{
  const res = await fetch(`http://localhost:3000/api/auth/logOut`,{
    credentials:'include'
  })
  const data= await res.json()
  if (!res.ok) {
    return { status: false, message: data.message || 'Unable to log out' }
  }
  return data
}








