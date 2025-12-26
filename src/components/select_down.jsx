import React from 'react';

const SelectDown = ({ options ,title}) => {  // Destructure props
  return (
    <div>
      <select className=" h-10 rounded-xl-1 w-25 px-3 py-2 bg-[#e6e6e6] text-black">
        <option value="">{title}</option>
        {options.map((option, index) => (  // Fix map syntax
          <option key={option.value || index} value={option.value}>
            {option.label || option.value}  
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectDown;
