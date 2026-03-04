import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function ProductDetails() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);
  const handleAddToCart = () => {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const item = {
    _id: product._id,
    title: product.title,
    price: product.price,
    image: product.images?.[0]
  };

  cart.push(item);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");

};

  const fetchProduct = async () => {
    try {

      const res = await api.get(`/products/${id}`);

      setProduct(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  if (!product) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto bg-white p-8 rounded shadow grid md:grid-cols-2 gap-10">

        <img
          src={product.images?.[0] || "https://via.placeholder.com/400"}
          alt={product.title}
          className="w-full h-96 object-cover rounded"
        />

        <div>

          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-4">
            {product.description}
          </p>

          <p className="text-2xl font-bold mb-4">
            ₹ {product.price}
          </p>

          <p className="text-sm text-gray-500 mb-6">
            Category: {product.category}
          </p>

          <button
  onClick={handleAddToCart}
  className="bg-blue-600 text-white px-6 py-2 rounded"
>
  Add to Cart
</button>

        </div>

      </div>

    </div>
  );
}