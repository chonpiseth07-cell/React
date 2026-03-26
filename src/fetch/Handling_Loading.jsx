import axios from 'axios'
import React, { use, useEffect, useState } from 'react'

export default function Handling_Loading() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const respone = await axios.get('https://fakestoreapi.com/products')
                setData(respone.data)
            }
            catch (err){
                setError(err.message)
            } finally {
                setTimeout(() => {
                    setLoading(false)
                }, 2000);
            }
        }
        fetchData()
    }, [])
    if (error) return <p className='text-red-500 text-center mt-5'>ERROR: (error)</p>
  return (
    <div className='min-h-screen bg-gray-100 flex flex-wrap justify-center gap-6 p-4'>
        {loading
        ? // Show skeloton laoding
        Array.from({length: 6}).map((_, index) => (
            <div key={index} className='h-[350px] max-w-sm w-full bg-white rounded-xl shadow-lg overflow-hidden animate-pulse'>
                <div className='h-52 bg-gray-300'></div>
                <div className='p-5'>
                    <div className='h-5 bg-gray-300 w-3/4 rounded'></div>
                    <div className='h-4 bg-gray-300 w-1/2 mt-2 rounded'></div>
                    <div className='mt-4 h-6 bg-gray-300 w-full rounded'></div>
                </div>
            </div>
        ))
        :
        data.map((product) => (
            <div
                key={product.id}
                className="max-w-sm w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
                {/* {Image} */}
                <div className='h-52 bg-gray-100 flex items-center justify-center'>
                    <img 
                        src={product.image}
                        alt={product.title}
                        className="h-full object-contain"
                    />
                </div>
                {/* Content */}
                <div className="p-5 space-y-2">
                    <h2 className="text-lg font-semibold text-gray-800">
                        {product.title}
                    </h2>
                    <p className="text-green-600 font-bold text-xl">
                        ${product.price}
                    </p>
                    {/* Button */}
                    <button className="w-full mt-3 bg-blue-500 text-white py-2 rouded-lg hover:bg-blue-600 transition">
                        Add to cart
                    </button>
                </div>
            </div>
        ))
        }
    </div>
  )
}
