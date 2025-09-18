import React from 'react'
import { Link } from 'react-router-dom'
import logo from './../assets/logo_icone.png'


const Navbar = () => {
  return (
    <div className='fixed w-full py-4 z-50 bg-[#ffffff] border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex justify-between items-center'>
                {/* logo */}
                <div className='text-2xl text-zinc-800 flex gap-2'>
                    <img className='w-[30px] h-[30px]' src={logo} alt="logo" />
                    <span className='text-black'>Nuxtcipes</span>
                </div>
                <div className='text-xl text-zinc-800'>
                    <Link to="/" 
                    className="text-black font-orbitron hover:text-[#f79f1a] transition">
                        Home
                    </Link>
                </div>
            </div>
        </div>

    </div>
  )
}

export default Navbar