import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        MarketNest
      </Link>

      <div className="flex gap-6 items-center">

        <Link to="/">Marketplace</Link>

        {token && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/create-product">Create Product</Link>
            <Link to="/my-products">My Products</Link>
            <Link to="/cart">Cart</Link>
          </>
        )}

        {!token && (
          <>
            <Link
              to="/login"
              className="bg-white text-blue-600 px-3 py-1 rounded"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-yellow-400 text-black px-3 py-1 rounded"
            >
              Signup
            </Link>
          </>
        )}

        {token && (
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 px-3 py-1 rounded"
          >
            Logout
          </button>
        )}


      </div>
      

    </nav>
  );
}