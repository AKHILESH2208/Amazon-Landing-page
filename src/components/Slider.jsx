import React, { useRef, useState } from 'react'

const Slider = ({ title, products }) => {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const scroll = (direction) => {
        const container = scrollRef.current;
        const scrollAmount = direction === 'left' ? -800 : 800;
        
        container.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });

        // Update arrow visibility after scroll
        setTimeout(() => {
            checkScroll();
        }, 300);
    };

    const checkScroll = () => {
        const container = scrollRef.current;
        if (container) {
            setShowLeftArrow(container.scrollLeft > 0);
            setShowRightArrow(
                container.scrollLeft < container.scrollWidth - container.clientWidth - 10
            );
        }
    };

    return (
        <div className='bg-white p-6 m-2 rounded-lg shadow relative text-black'>
            <h2 className='font-bold text-xl mb-4'>{title}</h2>
            
            {/* Left Arrow */}
            {showLeftArrow && (
                <button
                    onClick={() => scroll('left')}
                    className='absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition-all'
                >
                    <span className='text-2xl font-bold text-gray-700'>‹</span>
                </button>
            )}

            {/* Products Container */}
            <div
                ref={scrollRef}
                onScroll={checkScroll}
                className='flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth'
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {products.map((product, index) => (
                    <div
                        key={index}
                        className='flex-shrink-0 w-64 cursor-pointer hover:scale-105 transition-transform duration-300'
                    >
                        <img
                            src={product.img}
                            alt={product.name}
                            className='object-cover rounded-lg'
                        />
                        <div className='mt-2'>
                            <p className='text-sm font-semibold truncate'>{product.name}</p>
                            {product.price && (
                                <p className='text-lg font-bold'>{product.price}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Right Arrow */}
            {showRightArrow && (
                <button
                    onClick={() => scroll('right')}
                    className='absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition-all'
                >
                    <span className='text-2xl font-bold text-gray-700'>›</span>
                </button>
            )}
        </div>
    )
}

export default Slider
