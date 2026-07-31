import React, { useState } from 'react';
import { IoMdSearch } from "react-icons/io";
import { IoBagHandleOutline } from "react-icons/io5";
import plant from "../../assets/plant.png";
import { RiMenu3Line } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <header className='py-3 fixed  z-50 bg-[#0f1a12] w-full'>
            <nav className=' max-w-7xl mx-auto px-3 md:px-8 flex justify-between  items-center z-50' >
                <div className='flex justify-center items-center '>
                    <img src={plant} alt="logo" className='w-15 object-cover' />
                    <h1 className='text-lg font-medium'>Planto</h1>
                </div>

                <div className='md:flex hidden justify-center items-center'>
                    <ul className='flex md:gap-10 gap-2 '>
                        <li><a href="">Home</a></li>
                        <li><a href="">Plants Type</a></li>
                        <li><a href="">More</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
                <div className='md:flex hidden gap-8 text-lg '>
                    <IoMdSearch />
                    <IoBagHandleOutline />
                    < RiMenu3Line />
                </div>
                <div className='text-3xl flex md:hidden'>
                    {
                        menuOpen ?
                            <IoCloseSharp onClick={() => setMenuOpen(!menuOpen)} /> :
                            <RiMenu3Line onClick={() => setMenuOpen(!menuOpen)} />
                    }

                    {/* Resonsive Menu */}

                    <motion.div initial={{ x: "100%" }}
                        animate={{ x: menuOpen ? "0%" : "100%" }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="md:hidden p-4 min-h-screen w-full bg-[#18251b] fixed top-16 left-0 z-50"
                    >
                    <ul className='flex flex-col items-center font-medium text-lg text-white'>
                        <li className='py-4' ><a href="">Home</a></li>
                        <li className='py-4'><a href="">Plants Type</a></li>
                        <li className='py-4'><a href="">More</a></li>
                        <li className='py-4'><a href="">Contact</a></li>
                    </ul>
                </motion.div>
                {/* <div className=' md:hidden gap-2 '>
                        <IoMdSearch />
                        <IoBagHandleOutline />
                    </div> */}

            </div>
        </nav>
        </header >
    )
}

export default Navbar