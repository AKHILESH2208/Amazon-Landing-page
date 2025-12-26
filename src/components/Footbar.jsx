import React from 'react'
import FBComponents from './FBComponents';
import logo from '../assets/logo.png'

const Footbar = () => {
    const GTK=[
        {desc:'About Amazon'},
        {desc:'Careers'},
        {desc:'Press Releases'},
        {desc:'Amazon Science'},
    ];

    const CWU=[
        {desc:'Facebook'},
        {desc:'Twitter'},
        {desc:'Instagram'},
        
    ];

    const MMWU=[
        {desc:'Sell on Amazon'},
        {desc:'Sell under Amazon Accelerator'},
        {desc:'Protect and Build Your Brand'},
        {desc:'Amazon Global Selling'},
        {desc:'Supply to Amazon'},
        {desc:'Become an Affiliate'},
        {desc:'Fulfilment by Amazon'},
        {desc:'Advertise Your Products'},
        {desc:'Amazon Pay on Merchants'},
    ];

    const LUHY=[
        {desc:'Your Account'},
        {desc:'Returns Centre'},
        {desc:'Recalls and Product Safety Alerts'},
        {desc:'100% Purchase Protection'},
        {desc:'Amazon App Download'},
        {desc:'Help'},
    ];

  return (
    <div>
        <div className='flex justify-center items-center bg-[#37475A] h-12 hover:bg-[#485769] text-white text-sm cursor-pointer'> 
            <p>Back to top</p>
        </div>
        <div className="bg-[#232F3E] py-10 px-20 grid grid-cols-4 gap-10">
            <FBComponents title="Get to Know Us" descs={GTK}/>
            <FBComponents title="Connect with Us" descs={CWU}/>
            <FBComponents title="Make Money with Us" descs={MMWU}/>
            <FBComponents title="Let Us Help You" descs={LUHY}/>
        </div>
        <div className="bg-[#232F3E] py-8 flex justify-center items-center gap-8 border-t border-gray-700">
            <img src={logo} alt="logo" className='h-10 w-24 object-contain'/>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded text-white text-sm hover:bg-gray-800">
                <span>🌐</span> English
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded text-white text-sm hover:bg-gray-800">
                <span>🇮🇳</span> India
            </button>
        </div>
        <div className="bg-[#131A22] py-8 px-20">
            <div className="grid grid-cols-4 gap-8 text-white text-sm">
                <div>
                    <h4 className="font-bold mb-2">AbeBooks</h4>
                    <p className="text-gray-400">Books, art</p>
                    <p className="text-gray-400">& collectibles</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Amazon Web Services</h4>
                    <p className="text-gray-400">Scalable Cloud</p>
                    <p className="text-gray-400">Computing Services</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Audible</h4>
                    <p className="text-gray-400">Download</p>
                    <p className="text-gray-400">Audio Books</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">IMDb</h4>
                    <p className="text-gray-400">Movies, TV</p>
                    <p className="text-gray-400">& Celebrities</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Shopbop</h4>
                    <p className="text-gray-400">Designer</p>
                    <p className="text-gray-400">Fashion Brands</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Amazon Business</h4>
                    <p className="text-gray-400">Everything For</p>
                    <p className="text-gray-400">Your Business</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Amazon Prime Music</h4>
                    <p className="text-gray-400">100 million songs, ad-</p>
                    <p className="text-gray-400">free</p>
                    <p className="text-gray-400">Over 15 million podcast</p>
                    <p className="text-gray-400">episodes</p>
                </div>
            </div>
        </div>
        <div className="bg-[#131A22] py-6 text-center">
            <div className="flex justify-center gap-6 text-xs text-white mb-2">
                <a href="#" className="hover:underline">Conditions of Use & Sale</a>
                <a href="#" className="hover:underline">Privacy Notice</a>
                <a href="#" className="hover:underline">Interest-Based Ads</a>
            </div>
            <div className="text-xs text-gray-400">
                © 1996-2025, Amazon.com, Inc. or its affiliates
            </div>
        </div>
    </div>
  )
}

export default Footbar