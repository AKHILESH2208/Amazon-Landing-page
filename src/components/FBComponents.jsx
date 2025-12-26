import React from 'react'

const FBComponents = (props) => {
  return (
    <div className='text-white'>
        <h3 className='font-bold text-base mb-2'>{props.title}</h3>
        <ul className='space-y-1'>
            {props.descs.map((desc,index)=>(
                <li key={index}>
                    <p className='text-sm text-gray-300 hover:underline cursor-pointer'>{desc.desc}</p>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default FBComponents