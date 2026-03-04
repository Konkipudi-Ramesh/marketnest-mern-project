import { useEffect, useState } from "react";

export default function Cart() {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(cart);

  }, []);

  return (
    <div className="min-h-screen p-10">

      <h1 className="text-3xl font-bold mb-8 text-center">
        My Cart
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {cartItems.map((item, index) => (

          <div
            key={index}
            className="border p-4 rounded shadow"
          >

            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <h2 className="text-lg font-semibold mt-2">
              {item.title}
            </h2>

            <p>₹ {item.price}</p>

          </div>

        ))}

      </div>

    </div>
  );
}