import { Link } from "react-router-dom";
import { FaBalanceScale } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand">
          <FaBalanceScale /> Product Compare
        </span>

        <div>
          <Link className="btn btn-outline-light me-2" to="/">Home</Link>
          <Link className="btn btn-outline-light" to="/compare">Compare</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
