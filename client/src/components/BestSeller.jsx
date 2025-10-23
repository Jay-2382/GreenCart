import React from 'react'
import ProductCard from './ProductCard'
import { useAppContext } from '../context/AppContext'

const BestSeller = () => {
  const {products, loading} = useAppContext()
  
  if(loading) return (<div className="flex justify-center items-center h-64">
        <p>Loading...</p> {/* Replace with spinner or animation */}
      </div>)
  return (
    <div className='mt-16'>
      <p className='text-2xl, md:text-3xl font-medium'>Best Sellers</p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>

        {products.filter((product) => product.inStock).slice(0,5).map((product,index)=>(
          <ProductCard key={index} product={product}/>
        ))}
      </div>
    </div>
  )
}

export default BestSeller
