import { useState } from "react";
import productsData from "../data/products";
import ProductList from "../components/ProductList";

function Home() {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const toggleSelect = (product) => {
    setSelectedProducts((prev) =>
      prev.includes(product)
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  return (
    <div className="container mt-4">
      <div className="row mb-3">
        <div className="col">
          <h3>Select Products to Compare</h3>
        </div>
      </div>

      <ProductList
        products={productsData}
        selectedProducts={selectedProducts}
        onSelect={toggleSelect}
      />
    </div>
  );
}

export default Home;
