import { LogOutIcon, SearchIcon, ShoppingCartIcon, User2Icon } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Cart from './Cart'
import { useNavigate } from 'react-router'
import { clearUser } from './slice/userSlice'
import { logOut_api } from '../../service/auth'

function NavBar() {
  const user = useSelector(state => state.user.user)
  const navigate=useNavigate()
  const [profileShow, setProfileShow] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const dispatch=useDispatch()

  const firstName = user?.firstName ?? 'Guest'
const handleLogout=async()=>{
 const res = await logOut_api()
 if (!res.status){
 return alert(res.message || 'Unable to log out')
 }
  dispatch(clearUser())
  navigate('/login')
}
  return (
    <div className='relative'>
      <div className='relative m-5 flex h-15 items-center gap-20 rounded-xl p-2 shadow-sm'>
        {showCart && (
          <div
            className='fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-[2px]'
            onClick={() => setShowCart(false)}
          >
            <aside
              className='absolute right-0 top-0 h-screen w-96 border-l border-slate-200 bg-white p-6 shadow-2xl'
              onClick={event => event.stopPropagation()}
              aria-label='Shopping cart'
            >
              <div className='mb-6 flex items-center justify-between border-b border-slate-200 pb-4'>
                <h2 className='text-xl font-semibold text-slate-900'>Your Cart</h2>
                <button
                  type='button'
                  onClick={() => setShowCart(false)}
                  className='rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                  aria-label='Close cart'
                >
                  ×
                </button>
              </div>
              <Cart />
            </aside>
          </div>
        )}

        <span className='w-[10%] font-sans text-[30px] font-bold text-slate-900'>
          <span className='m-1 h-10 w-10 rounded-full bg-gray-300 p-0.5'>M</span>
          art
        </span>

        <div className='mr-5 flex w-full items-center justify-end gap-10'>
          <label className='flex h-11 w-[30%] items-center rounded-xl bg-slate-200 p-2 focus-within:ring-1 focus-within:ring-offset-teal-900'>
            <SearchIcon size={25} className='m-1 text-slate-800' aria-hidden='true' />
            <input
              type='search'
              placeholder='Search Products'
              className='ml-2 w-full outline-none placeholder:text-slate-600'
              aria-label='Search products'
            />
          </label>

          <button
            type='button'
            className='relative cursor-pointer'
            onClick={() => alert('hi')}
            aria-label='Toggle shopping cart'
          >
            <ShoppingCartIcon aria-hidden='true' />
            <span className='absolute right-[-9px] top-[-10px]'>0</span>
          </button>

          <button
            type='button'
            className='flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-amber-400 font-sans text-2xl font-bold'
            onClick={() => setProfileShow(show => !show)}
            aria-label='Toggle profile menu'
            aria-expanded={profileShow}
          >
            {firstName.slice(0, 1)}
          </button>
        </div>

        {profileShow && (
          <div className='absolute right-5 top-full z-10 mt-1 h-40 w-36 rounded-xl border border-slate-200 bg-white p-4 shadow-lg'>
            <span className='mb-3 flex items-center gap-2 font-medium text-slate-700'>
              <User2Icon size={18} className='text-slate-500' aria-hidden='true' />
              {firstName}
            </span>
            <span className='mb-3 flex items-center gap-2 font-medium text-slate-700'>
              <ShoppingCartIcon size={18} className='text-slate-500' aria-hidden='true' />
              My order
            </span>
            <button className='flex items-center gap-2 font-medium text-slate-700'
            onClick={handleLogout}
            >
              <LogOutIcon size={18} className='text-slate-500' aria-hidden='true' />
              Log Out
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default NavBar
