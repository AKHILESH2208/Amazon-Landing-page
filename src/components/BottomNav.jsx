import React from 'react'
import { IoMenu } from "react-icons/io5";


const BottomNav = () => {
  const menuItems = [
    'Fresh',
    'MX Player',
    'Sell',
    'Best Sellers',
    'Mobiles',
    "Today's Deals",
    'Customer Service',
    'Prime',
    'New Releases',
    'Amazon Pay',
    'Fashion'
  ];

  return (
    <div className='bg-[#232F3E] text-white h-10 flex items-center justify-between gap-5 px-4 text-sm '>
        <div className='flex items-center gap-1 hover:border hover:border-white p-2 rounded cursor-pointer font-bold'>
            <IoMenu className='text-xl'/>
            <span>All</span>
        </div>
        
        {menuItems.map((item, index) => (
          <span 
            key={index}
            className='hover:border hover:border-white p-2 rounded cursor-pointer whitespace-nowrap'
          >
            {item}
          </span>
        ))}
    </div>
  )
}

export default BottomNav