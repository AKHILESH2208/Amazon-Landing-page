import React from 'react'
import Products from './products';

const ProductView = () => {
    const Applicance=[
        {id:'Air Conditioner',img:'https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg'},
        {id:'Refrigerators',img:'https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08345R1ZW._SY116_CB667322346_.jpg'},
        {id:'Microwave',img:'https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B07G5J5FYP._SY116_CB667322346_.jpg'},
        {id:'Washing Machine',img:'https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/186x116---wm._SY116_CB667322346_.jpg'}
    ];
    const Home=[
        {id:'Cleaning supplies',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wipes_low_res_V1._SY116_CB549138744_.jpg'},
        {id:'Bathroom accessories',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Shower_heads_low_res_V1._SY116_CB549138744_.jpg'},
        {id:'Home tools',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Tools_low_res_V1._SY116_CB549138744_.jpg'},
        {id:'Wallpapers',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wallpapers_low_res_V1._SY116_CB549138744_.jpg'}
    ];
    const HeadPhones=[
        {id:'Starting ₹249| boAt',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg'},
        {id:'Starting ₹349| boult',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Boult_0.5x._SY116_CB553870684_.jpg'},
        {id:'Starting ₹649| Noise',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Noise_0.5x._SY116_CB553870684_.jpg'},
        {id:'Starting ₹149| Zebronics',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/MSO/PD3/PC_QuadCard_Zeb_0.5x_1._SY116_CB570220221_.jpg'}
    ];
    const Automobile=[
        {id:'Cleaning accessories',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Glasscare1X._SY116_CB410830553_.jpg'},
        {id:'Tyre & rim case',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Rim_tyrecare1x._SY116_CB410830552_.jpg'},
        {id:'Helmets',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Vega_helmet_186x116._SY116_CB405090404_.jpg'},
        {id:'Vacuum cleaner',img:'https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Vaccum1x._SY116_CB410830552_.jpg'}
    ];
    const AmazonBrand=[
        {id:1,img:''},
        {id:2,img:''},
        {id:3,img:''},
        {id:4,img:''}
    ];
  return (
    <div className='grid justify-between p-5 pt-20 grid-cols-4 text-black bg-[#d5d9d9] -mt-40 relative z-10'>
        <Products 
        title='Appliances for your home | Up to 55% off'
        prods={Applicance}
          />
          <Products 
        title='Starting ₹49 | Deals on home essentials'
        prods={Home}
          />
          <Products 
        title='Starting ₹149 | Headphones'
        prods={HeadPhones}
          />
          <Products 
        title='Automotive essentials | Up to 60% off'
        prods={Automobile}
          />
         
    </div>
  )
}

export default ProductView