import { useState } from "react";
import Card from "./components/Card";
import Header from "./components/Header";
import Footer from "./components/Footer";

//PARENT COMPONENT
function App() {
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    const res = await fetch("https://fakestoreapi.com/products?limit=5");
    const data = await res.json();
    setProducts(data);
  }

  return (
    <div>
      <Header /> {/* HEADER COMPONENT */}
      
      
      {/* FETCH BUTTON */}
      <button className="fetch-button" onClick={fetchProducts}>
        Fetch Products
      </button>


      <div className="card-section">
        {products.map((product) => (
          <Card
            key={product.id}
            title={product.title}
            price={`$${product.price}`}
            image={product.image}
          />
        ))}
      </div>

      <Footer/>
    </div>
  );
}

export default App;
