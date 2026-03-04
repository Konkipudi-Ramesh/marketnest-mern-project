import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Marketplace() {

  // Store products from backend
  const [products, setProducts] = useState([]);

  // Search text
  const [search, setSearch] = useState("");

  // Category filter
  const [category, setCategory] = useState("");

  // Pagination page
  const [page, setPage] = useState(1);

  // Total pages from backend
  const [totalPages, setTotalPages] = useState(1);

  // Run when page changes
  useEffect(() => {
    fetchProducts();
  }, [page]);

  // Fetch products from backend
  const fetchProducts = async () => {
    try {

      const res = await api.get("/products", {
        params: {
          search,
          category,
          page
        }
      });

      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);

    } catch (error) {
      console.log(error);
    }
  };

  // Search button click
  const handleSearch = () => {
    setPage(1);
    fetchProducts();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Marketplace
      </h1>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-8 justify-center">

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
          <option value="Shoes">Shoes</option>
        </select>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Search
        </button>

      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {/* If no products */}
        {products.length === 0 && (
          <p className="text-center col-span-4 text-gray-500">
            No products found
          </p>
        )}

        {/* Loop products */}
        {products.map((product) => (

          <Link
            key={product._id}
            to={`/product/${product._id}`}
            className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden"
          >

            {/* Product Image */}
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-64 object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                No Image
              </div>
            )}

            {/* Product Info */}
            <div className="p-3">

              <h2 className="text-sm font-semibold truncate">
                {product.title}
              </h2>

              <p className="text-gray-500 text-xs mt-1">
                {product.category}
              </p>

              <p className="text-lg font-bold text-gray-900 mt-2">
                ₹ {product.price}
              </p>

            </div>

          </Link>

        ))}

      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-10">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="font-semibold">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Next
        </button>

      </div>

    </div>
  );
}