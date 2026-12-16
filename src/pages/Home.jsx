import {useEffect, useState} from "react";
import Product from "../components/Product.jsx";

export default function Home() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/v1/products')
            .then(response=> {
                if (!response.ok) {
                    throw new Error(`Error happened: ${response.status}`)
                }
                return response.json()
            })
            .then(data=> { setProducts(data) })
            .catch(error=> { setError(error) })
            .finally(() => setLoading(false))

    }, [])


    if (loading){
        return <p>Loading ......</p>
    }

    if (error){
        return <p>Error: {error}</p>
    }

    const productList = products.map((item) => <Product data={item}/>)

    return (<>
       <div className="container">
            <div className="row">
                {productList}
            </div>
       </div>
    </>)
}