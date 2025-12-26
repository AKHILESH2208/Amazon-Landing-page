import React from 'react'

const Products = (props) => {
   const prods = props.prods;
  return (
    <div className='bg-white p-4 m-2 rounded-lg shadow h-120'>
        <div className=''>
        <h2 className='font-bold items-center text-lg mb-3'>{props.title}</h2>
        <ul className='grid items-center grid-cols-2 gap-3 p-4'>
            {prods.map((prod,index)=>(
                <li key={index} className='p-3'>
                    <img src={prod.img} className='h-25 w-25'/>
                    <p>{prod.id}</p>
                </li>
            ))}
        </ul>
        </div>
        
            <a className='text-blue-400 hover:text-blue-950' href=''>See More</a>

        
    </div>
  )
}

export default Products