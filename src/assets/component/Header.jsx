import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <div className='container mx-auto px-4'>
        <h2 className='text-center text-red-700 font-bold text-4xl mt-3'>Countries App</h2>

        <nav className="flex justify-center gap-4 mt-5">
         
          <Link to="/" className="border p-2 rounded hover:bg-gray-100">All countries</Link>
          <Link to="/africa" className="border p-2 rounded hover:bg-gray-100">Africa</Link>
          <Link to="/oceania" className="border p-2 rounded hover:bg-gray-100">Oceania</Link>
          <Link to="/asia" className="border p-2 rounded hover:bg-gray-100">Asia</Link>
          <Link to="/europe" className="border p-2 rounded hover:bg-gray-100">Europe</Link>
          <Link to="/americas" className="border p-2 rounded hover:bg-gray-100">Americas</Link>
          <Link to="/antarctic" className="border p-2 rounded hover:bg-gray-100">Antarctic</Link>
        </nav>


      </div>

    </div>
  )
}

export default Header