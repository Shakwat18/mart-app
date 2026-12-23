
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
export const resetPassword_api = async (email) => {
  const res = await fetch(`http://localhost:3000/api/auth/resetPassword`, {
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








