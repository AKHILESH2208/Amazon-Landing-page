import React from 'react'
import Logo from '../assets/logo.png'
import { IoLocationOutline } from "react-icons/io5";
import SelectDown from './select_down';
import { FaSearch } from "react-icons/fa";
import ind from '../assets/ind.png'
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
    const categoryOptions = [
  { value: "all", label: "All Categories" },
  { value: "alexa-skills", label: "Alexa Skills" },
  { value: "amazon-devices", label: "Amazon Devices" },
  { value: "amazon-fashion", label: "Amazon Fashion" },
  { value: "amazon-fresh", label: "Amazon Fresh" },
  { value: "amazon-fresh-meat", label: "Amazon Fresh Meat" },
  { value: "amazon-pharmacy", label: "Amazon Pharmacy" },
  { value: "appliances", label: "Appliances" },
  { value: "apps-games", label: "Apps & Games" },
  { value: "audible-audiobooks", label: "Audible Audiobooks" },
  { value: "baby", label: "Baby" },
  { value: "beauty", label: "Beauty" },
  { value: "books", label: "Books" },
  { value: "car-motorbike", label: "Car & Motorbike" },
  { value: "clothing-accessories", label: "Clothing & Accessories" },
  { value: "collectibles", label: "Collectibles" },
  { value: "computers-accessories", label: "Computers & Accessories" },
  { value: "deals", label: "Deals" },
  { value: "electronics", label: "Electronics" },
  { value: "furniture", label: "Furniture" }
];

const languageOptions = [
  { value: "en-IN", label: "English - EN" },
  { value: "hi-IN", label: "हिन्दी - HI" },
  { value: "ta-IN", label: "தமிழ் - TA" },
  { value: "te-IN", label: "తెలుగు - TE" },
  { value: "kn-IN", label: "ಕನ್ನಡ - KN" },
  { value: "ml-IN", label: "മലയാളം - ML" },
  { value: "bn-IN", label: "বাংলা - BN" },
  { value: "mr-IN", label: "मराठी - MR" }
];


  return (
    <div className='sticky top-0 z-50 bg-[#131A22] text-white py-2 px-4 flex items-center justify-between gap-4'>
        {/* Logo and Delivery Section */}
        <div className='flex items-center gap-4 hover:border hover:border-white p-1 rounded cursor-pointer'>
             <img src={Logo} alt="Amazon Logo" className='w-24 h-10 object-contain' />
        </div>
        
        <div className='flex items-center gap-1 hover:border hover:border-white p-2 rounded cursor-pointer'>
            <IoLocationOutline className='text-xl'/>
            <div className='flex flex-col'>
                <span className='text-xs text-gray-300'>Deliver to</span>
                <span className='text-sm font-bold'>Update Location</span>
            </div>
        </div>

        {/* Search Bar */}
        <div className='flex items-center flex-1 max-w-2xl'>
            <SelectDown className='bg-gray-200 text-black rounded-l h-10 px-2' options={categoryOptions} title='All'/>
            <input 
                type='text' 
                placeholder='Search Amazon.in' 
                className='bg-white text-black w-full h-10 px-4 outline-none'
            />
            <button className='bg-[#FEBD69] hover:bg-[#F3A847] w-12 h-10 flex justify-center items-center rounded-r'>
                <FaSearch className='text-black text-xl'/>
            </button>
        </div>

        {/* Language Selector */}
       <div className='flex items-center gap-1 hover:border hover:border-white p-2 rounded cursor-pointer'>
            <img src={ind} alt="India" className='w-6 h-4'/>
            <SelectDown options={languageOptions} title='EN'/>
       </div>

        {/* Account Section */}
       <div className='hover:border hover:border-white p-2 rounded cursor-pointer'>
            <span className='text-xs'>Hello, sign in</span>
            <div className='text-sm font-bold'>Account & Lists</div>
        </div>

        {/* Returns & Orders */}
        <div className='hover:border hover:border-white p-2 rounded cursor-pointer'>
            <span className='text-xs'>Returns</span>
            <div className='text-sm font-bold'>& Orders</div>
        </div>

        {/* Cart */}
        <div className='flex items-center gap-2 hover:border hover:border-white p-2 rounded cursor-pointer'>
            <div className='relative'>
                <FaShoppingCart className='text-3xl'/>
                <span className='absolute -top-1 left-4 bg-[#F08804] text-white text-xs font-bold rounded-full px-1.5'>0</span>
            </div>
            <span className='text-sm font-bold'>Cart</span>
        </div>
        
    </div>
  )
}

export default Navbar