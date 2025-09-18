import React from 'react'


const Footer = () => {
  return (
        <div className='py-8 border-t border-zinc-200 bg-[#efe7eb]'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex flex-col md:flex-row items-center justify-between'>
            <div className='mb-6 md:mb-0 flex items-center gap-4'>
                <span className='text-black'>Nuxtcipes</span>
            </div>
            <div className='text-zinc-900 text-sm'>
                @ 2026 Fernanda Marino Developer, All rights reserved.
            </div>
            </div>
        </div>
    </div>
  )
}

export default Footer