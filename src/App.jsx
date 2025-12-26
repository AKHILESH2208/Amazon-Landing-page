import Navbar from "./components/Navbar"
import BottomNav from "./components/BottomNav"
import Midbar from "./components/midbar"
import ProductView from "./components/ProductView"
import Slider from "./components/Slider"
import Footbar from "./components/Footbar"

function App() {
  
  const bestSellers = [
    { name: 'Winter Hat & Gloves Set', img: 'https://m.media-amazon.com/images/I/61BdYFnS+UL._AC_SY200_.jpg', price: '₹499' },
    { name: 'Beanie Cap', img: 'https://m.media-amazon.com/images/I/71OAvZWN00L._AC_SY200_.jpg', price: '₹299' },
    { name: 'Mens Jacket', img: 'https://m.media-amazon.com/images/I/619xMvtqClL._AC_SY200_.jpg', price: '₹1,299' },
    { name: 'Black Jacket', img: 'https://m.media-amazon.com/images/I/61hz9cK6gnL._AC_SY200_.jpg', price: '₹999' },
    { name: 'Socks', img: 'https://m.media-amazon.com/images/I/91BGjOT9h0L._AC_SY200_.jpg', price: '₹399' },
    { name: 'Saree', img: 'https://m.media-amazon.com/images/I/71I53evweVL._AC_SY200_.jpg', price: '₹599' },
    { name: 'Sports Socks Pack', img: 'https://m.media-amazon.com/images/I/81biKixsaDL._AC_SY200_.jpg', price: '₹449' },
    { name: 'Woolen Cap', img: 'https://m.media-amazon.com/images/I/71ETCqzBUVL._AC_SY200_.jpg', price: '₹249' },
  ];
  
  return (
    <>
     <Navbar />
     <BottomNav/>
     <Midbar/>
     <ProductView/>
     <Slider title="Best Sellers in Clothing & Accessories" products={bestSellers} />
     <Footbar/>
    </>
  )
}

export default App
