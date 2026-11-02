import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
//useState hook used when dealing with var
//useEffect hook used when handling data using fetch

function Product()
{
    const[products, setProducts] = useState([]);
    //products -- stores product data
    //setProducts --updates products data

    //fetch the data from json file
    useEffect(()=> {
        fetch("/products.json")
        .then(response=>response.json())//converts to the object
        .then((data)=>setProducts(data)) //pass it to the setProducts
    }, []);



    return (
        <div className="container">
            <h2>List Products here</h2>
            {/* list the products from json here */}
            {/* use map() to loop through the content */}
            {products.map((product)=>
                                (<p key={product.id}>
                                <Link to={`/pDetails/${product.id}`}>{product.name}</Link>
                                </p>

                                ))}
        </div>

    );
}

export default Product;