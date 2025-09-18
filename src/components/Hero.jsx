import React from 'react'
import hero from './../assets/hero_prato2.png'


const Hero = () => {
  return (
    <div className='min-h-screen flex items-center bg-[#efe7eb]'>
        <div className='max-w-7xl mx-auto px-6 py-20'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                {/* left side */}
                <div className='text-center lg:text-left'>
                    <h1 className='text-3xl sm:text-4xl md:text-5xl mb-10 '>
                        Master the Kitchen with Ease: Unleash <br /> Your Inner Chef Today!
                    </h1>
                    <p className='text-xl mb-6'>
                        Discover recipes helping you <br /> to find the way to cook.
                    </p>
                    <div className='flex flex-col md:flex-row items-center gap-4'>
                        <button className='flex gap-2 items-center px-8 py-3 bg-[#f79f1a] rounded-2xl text-white hover:bg-[#f79f1a]/60 transition duration-300 cursor-pointer'>
                            Browser  Recipes
                        </button>
                    </div>
                </div>
                {/* right side */}
                <div className='flex justify-center'>
                    <div className='relative w-80 h-80 sm:w-148 sm:h-148'>
                        <div className='absolute inset-0 rounded-2xl overflow-hidden'>
                            <img className='w-full h-full object-cover' src={hero} alt="hero" />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>  
  )
}

export default Hero