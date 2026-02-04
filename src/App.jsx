import Footer from './Components/Footer.jsx';
import './App.css'
import Header from './Components/Header.jsx'
import ProductList from './Components/ProductList.jsx';
import Sidebar from './Components/Sidebar.jsx';

import { useState } from 'react';
function App() {

  
const products = [
{ id: 1, title: "Laptop", price: 50000, category: "Electronics", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 2, title: "T-Shirt", price: 500, category: "Clothing", inStock: false, image: "https://placehold.co/200x150/orange/white" },
{ id: 3, title: "Book", price: 300, category: "Books", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 4, title: "Headphones", price: 1200, category: "Electronics", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 5, title: "Shoes", price: 2200, category: "Clothing", inStock: false, image: "https://placehold.co/200x150/orange/white" },
{ id: 6, title: "Notebook", price: 150, category: "Books", inStock: true, image: "https://placehold.co/200x150/orange/white" },
];

const [selectedBrands,setSelectedBrands]=useState([]);
const [search,setSearch]=useState("");



let a=products.map((p)=>p.category);
console.log(a);
let s=new Set(a);
let a1=[...s].sort();
console.log(a1);



  return (
    <>
    <div>
    <Header search={search} setSearch={setSearch} />
    <div className='flex'>
    <div className=''>
    <Sidebar category={a1} selectedBrands={selectedBrands} setSelectedBrands={setSelectedBrands}/>
    </div>
    <div className='h-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 m-auto  mx-xl-auto mt-4 p-md-5 items-center wrap-normal'>
    <ProductList search={search}/>
    </div>
    </div>
    <div>
    <Footer />
    </div>
  </div>
    </>
  )
}

export default App
