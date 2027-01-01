import React from 'react'

function Cart() {
  return (
   <div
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
      </div>
  )
}

export default Cart
