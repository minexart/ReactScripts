import { useState, useEffect } from "react";
import { useParams, Link} from "react-router-dom";

/*useParams is new. It reads the changing part of the URL.
Link is the no-reload link again. It's used here for the "Back" button.
 */

function ProductDetails () {

    const { id } = useParams();

    const [ product, setProduct ] = useState(null);

    useEffect(() => {
        fetch("/products.json")
        .then(response => response.json())
        .then((data)=> {
            const found = data.find((p) => p.id === parseInt(id));

            setProduct(found);
        });

    }, [id]);

            if (!product) {
            return <p>Loading...</p>;
        }

    return (
        <div className="container">
            <h2>{product.name}</h2>
            <p>Product ID: {product.id}</p>
            <p>Product Price: RM {product.price}</p>
            <p>Product Description: {product.description}</p>
            <Link to="/products">Back to Products</Link>
        </div>
    );

}
export default ProductDetails;



