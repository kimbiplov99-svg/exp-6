import { useState } from 'react'
import React from 'react'
import ProductCard from './ProductCard'
import { useEffect } from 'react'
import ProductList from './ProductList'

export default function App() {
  const[product,setProduct]=useState([])
  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then((data)=>{
      setProduct(data.products);
    })
    .catch((error)=>{
      console.error("Error fetching products:", error);
    })
  },[])
  return (

    <div className="app">
      <h1>Product Listing- Biplob - 2500031486</h1>
      {product.length===0 ? (<p>No products available</p>) : 
      ( <ProductList products={product} />)
}
    </div>
  )
}
