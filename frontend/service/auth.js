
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








