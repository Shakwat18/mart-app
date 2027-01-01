import {  LogOutIcon, SearchIcon, ShoppingCartIcon, User2Icon } from 'lucide-react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import Cart from './Cart'

function NavBar() {
    const user=useSelector(state=> state.user.user)
    const [profileShow, setProfileShow]=useState(false)
    const [showCart, setShowCart]=useState(true)
  return (
    <div className='relative'>
    <div className='relative h-15 m-5 rounded-xl p-2 flex gap-20 items-center shadow-sm'>
       {showCart && <div
        className='fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-[2px]'
        onClick={() => setShowCart(false)}
      >
        <div
          className='absolute top-0 right-0 h-screen w-96 border-l border-slate-200 bg-white p-6 shadow-2xl'
          onClick={(event) => event.stopPropagation()}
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
        </div>
      </div>}
        {/* shop Name */}
      <span className='text-slate-900 font-bold text-[30px] font-sans w-[10%]'>
        <span  className='bg-gray-300 rounded-full m-1 h-10 w-10 p-0.5'>
        M
        </span>
      art
      </span>

      <div className=' w-full flex items-center justify-end gap-10 mr-5  '>
    
    {/* search section  */}
<div

 className='h-11 w-[30%] bg-slate-200 flex  items-center m-1 p-2 rounded-xl    focus-within:ring-1 focus-within:ring-offset-teal-900'

>
    <SearchIcon size={25} className='text-slate-800 m-1'/>
    <input type="text"  placeholder='Search Products ' className='transparent outline-none placeholder:text-slate-600 ml-2'/>
</div>

{/* cart section  */}
<button className='relative' onClick={()=>setShowCart(pre=> !pre)}>
    <ShoppingCartIcon/>
    <span className='absolute z-2 right-[-9px] top-[-10px]'>0</span>
</button>

{/* profile section  */}
<button className='h-8 w-8 rounded-full bg-amber-400 flex items-center justify-center font-bold font-sans cursor-pointer text-2xl' onClick={()=>setProfileShow((pre)=> !pre)}>
    {user.firstName.slice(0,1)}
</button>
      </div>
      {/* profile drop down */}

{profileShow && <div className="absolute right-5 top-full z-10 mt-1 h-40 w-36 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
   <span className="flex items-center gap-2 font-medium text-slate-700 mb-3">
     <User2Icon size={18} className="text-slate-500" />
     {user.firstName}
   </span>
   <span className="flex items-center gap-2 font-medium text-slate-700 mb-3">
    <ShoppingCartIcon size={18} className="text-slate-500" />
    My order
   </span>
   <span className="flex items-center gap-2 font-medium text-slate-700">
   <LogOutIcon  size={18} className="text-slate-500" />
   Log Out
   </span>
   
      </div>}
    </div>
    </div>
  )
}

export default NavBar
