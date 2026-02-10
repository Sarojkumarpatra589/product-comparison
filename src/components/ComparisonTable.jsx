function ComparisonTable({ products }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Feature</th>
            {products.map(p => (
              <th key={p.id}>{p.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Price</td>
            {products.map(p => <td key={p.id}>₹{p.price}</td>)}
          </tr>
          <tr>
            <td>Brand</td>
            {products.map(p => <td key={p.id}>{p.brand}</td>)}
          </tr>
          <tr>
            <td>Rating</td>
            {products.map(p => <td key={p.id}>⭐ {p.rating}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ComparisonTable;
