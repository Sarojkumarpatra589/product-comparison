import products from "../data/products";
import ComparisonTable from "../components/ComparisonTable";

function Compare() {
  return (
    <div className="container mt-4">
      <div className="row mb-3">
        <div className="col">
          <h3>Product Comparison</h3>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <ComparisonTable products={products} />
        </div>
      </div>
    </div>
  );
}

export default Compare;
