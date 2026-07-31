import React from 'react';
import palnto from "../../assets/plant.png";

const Footer = () => {
    return (
        <footer className='bg-[#18251b] py-2'>
            <div className=' max-w-7xl mx-auto px-3 md:px-6 gap-2  md:gap-4 grid grid-cols-1 md:grid-cols-3'>
                <div>
                    <div className='flex gap-2 items-center'>
                        <img src={palnto} alt="logo" className='md:w-20 w-15 object-center' />
                        <h1 className='md:text-4xl text-2xl font-bold '>Planto.</h1>
                    </div>
                    <div className='mt-3'>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                            do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    </div>

                </div>
                <div className='mt-4 flex-row justify-center items-center md:ml-28'>
                    <h1 className='text-2xl font-medium py-2  '>Quick Link’s</h1>
                    <p className='py-2'>Home</p>
                    <p className='py-2'>Type’s Of plant’s</p>
                    <p className='py-2'>Contact</p>
                    <p className='py-2'>Privacy</p>
                </div>
                <div className="mt-4">
                    <h1 className="text-2xl font-bold">For Every Update.</h1>

                    <div
                        className="
      mt-5
      flex
      w-full
      max-w-md
      overflow-hidden
      rounded-xl
      border border-white/20
      bg-[#18251b]
    "
                    >
                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            className="
        flex-1
        bg-transparent
        px-4
        py-3
        text-white
        placeholder:text-gray-400
        outline-none
      "
                        />

                        <button
                            className="
        bg-white
        px-4
        sm:px-8
        md:px-10
        text-sm
        sm:text-base
        font-semibold
        text-black
        hover:bg-gray-200
        transition
      "
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
             
           <div className="w-full border-t-2 border-green-500 mt-6 pt-5">
  <div className="flex justify-center items-center">
    <h1 className="text-sm text-white">
      © 2026 Planto. All Rights Reserved.
    </h1>
  </div>
</div>
        </footer>
    )
}

export default Footer