import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function MyProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await api.get("/products/my-products", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setProducts(res.data || []);

    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleDelete = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await api.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert("Product deleted");

      fetchProducts();

    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-8 text-center">
        My Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.length === 0 && (
          <p className="text-center col-span-3 text-gray-500">
            No products found
          </p>
        )}

        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white p-4 rounded shadow"
          >

            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-48 object-cover rounded"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded">
                No Image
              </div>
            )}

            <h2 className="text-xl font-semibold mt-3">
              {product.title}
            </h2>

            <p className="text-gray-600">
              ₹ {product.price}
            </p>

            <div className="flex gap-2 mt-4">

              <Link
  to={`/edit-product/${product._id}`}
  className="bg-yellow-500 text-white px-3 py-1 rounded"
>
  Edit
</Link>

              <button
                onClick={() => handleDelete(product._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}