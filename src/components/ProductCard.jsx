function ProductCard({ product, isSelected, onSelect }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>{product.name}</h5>
        <p>Brand: {product.brand}</p>
        <p>Price: ₹{product.price}</p>
        <p>Rating: ⭐ {product.rating}</p>
        <button
          className={`btn ${isSelected ? "btn-danger" : "btn-primary"}`}
          onClick={() => onSelect(product)}
        >
          {isSelected ? "Remove" : "Compare"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
