import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./Home";
import Product from "./Product";
import ProductDetails from "./ProductDetails";



function App()
{
  return(
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products"> Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/products" element={<Product/>}></Route>
        <Route path="/pDetails/:id" element={<ProductDetails/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;