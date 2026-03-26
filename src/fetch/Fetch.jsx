import React, { useEffect, useState } from 'react'

export default function Fetch() {
    const [data, setData] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(products => setData(products))
            .catch((error) => console.error("Error", error))
    }, []);
    return (
        <div>
            <ul>
                {data.slice(0,5).map((pro) => (
                    <li key={pro.id}>
                        <h3>Title{pro.id} : {pro.title}</h3>
                    </li>
                )
                )}
            </ul>
        </div>
    )
}
