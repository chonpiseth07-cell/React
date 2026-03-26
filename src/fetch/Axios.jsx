import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Axios() {
    const [data, setData] = useState([])
    useEffect(() => {
        const FetchApi = async () => {
            try{
                const respone = await axios.get('https://fakestoreapi.com/products')
                setData(respone.data)
            }catch(error){
                console.log(error)
            }
        }
        FetchApi()
    }, [])
  return (
    <div>
        <ul>
            {data.slice(0,10).map((pro) => (
                <li key={pro.id}>
                    <h3>Title{pro.id} : {pro.title}</h3>
                </li>
            ))}
        </ul>
    </div>
  )
}
