import React from 'react'

export default function Header() {
  return (
      <header className='navBar flex items-center justify-between'>

        <div className='navLift'>
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">DigiTools</h1>

        </div>
        <div className='navMiddle'>
          <ul className='navList'>
            <li>Products</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonials</li>
            <li>FAQ</li>
          </ul>

        </div>
        <div className='navRight flex items-center gap-4'>
          <img src="../assets/images/products/shopping-cart.png" alt="" />
          <button>Login</button>
          <button className=' btn h-8 w-full bg-linear-to-r from-primary to-secondary'>Get Started</button>

        </div>
      </header>
  )
}


