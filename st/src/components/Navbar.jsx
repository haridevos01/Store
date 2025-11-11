import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='flex items-center justify-between px-6 py-4 bg-white shadow'>
        <Link to='/' className='text-2xl font-bold text-purple-600'>
        Cart 
        </Link>
    <Link to="/cart" className="text-purple-600 underline">Go to Cart</Link>
    <div className='flex items-center gap-4'>
        <input className='px-4 py-2 rounder-xl bg-gray-100 focus:outline-none' placeholder='Search...'/>
    </div>
    </nav>
  )

}

export default Navbar