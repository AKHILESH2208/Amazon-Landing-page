import React from 'react'
import { useState } from 'react';

const Midbar = () => {
    const [currImg, setImg] = useState(0);

    const slides=[
        {id:1,img:"https://images-eu.ssl-images-amazon.com/images/G/31/img21/MA2025/GW/BAU/Unrec/PC/934044815._CB551384116_.jpg"},
        {id:2,img:"https://images-eu.ssl-images-amazon.com/images/G/31/img23/Consumables/X-GL/Feb5/PC_Hero_1_3000._CB582457311_.jpg"},
        {id:3,img:"https://images-eu.ssl-images-amazon.com/images/G/31/img22/Wireless/devjyoti/GW/Uber/Nov/uber_new_high._CB537689643_.jpg"},
        {id:4,img:"https://images-eu.ssl-images-amazon.com/images/G/31/img23/Softlines_JWL_SH_GW_Assets/2024/BAU_BTF/Nov/Unrec/Shoes/1/30001._CB542120021_.jpg"},
        {id:5,img:"https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/af_pc_2x._CB792409181_.jpg"}
    ];

    function rightChange(){
        setImg((currImg + 1) % slides.length);
    }
    
    function leftChange(){
        setImg((currImg - 1 + slides.length) % slides.length);
    }

    
  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-cover bg-center bg-no-repeat"
    style={{backgroundImage:`url(${slides[currImg].img})`}}
    >
        {/* <img src={slides[currImg].img} alt="banner" className="w-full h-full object-cover" /> */}
        <button
        onClick={leftChange}
        className='absolute left-4 top-1/4 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-3 shadow-lg text-xl font-bold'
        >{"<"}</button>
        <button
        onClick={rightChange}
        className='absolute right-4 top-1/4 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-3 shadow-lg text-xl font-bold'
        >{">"}</button>
    </div>
  )
}

export default Midbar