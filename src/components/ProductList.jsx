import ProductCard from "./ProductCard";

function ProductList({ products, selectedProducts, onSelect }) {
  return (
    <div className="row">
      {products.map(product => (
        <div className="col-lg-4 col-md-6 col-sm-12" key={product.id}>
          <ProductCard
            product={product}
            isSelected={selectedProducts.includes(product)}
            onSelect={onSelect}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
