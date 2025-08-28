import React, { useState } from "react";
import { IoCartOutline } from "react-icons/io5";

const products = [
  {
    id: 1,
    name: "Ferrari",
    price: 105000000,
    image:
      "https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGZlcnJhcml8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    name: "Rolls-Royce",
    price: 89500000,
    image:
      "https://img.autocarindia.com/ExtraImages/20240927114857_Cullinan.jpg?w=700&c=1",
  },
  {
    id: 3,
    name: "Bugatti La Voiture Noire",
    price: 1320000000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-qmcBVYdf-7d8ilDOJJ7lsEo2awtmqt1KZg&s",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ✅ Total calculation
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <>
      <h1 className="text-center text-5xl font-bold mb-20">Add To Cart</h1>

      {/* Products Section */}
      <div className="w-[80%] mx-auto bg-gray-100 p-6 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-semibold text-center mb-8 text-gray-800">
          🚘 Luxury Cars Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-900">
                  {product.name}
                </h3>
                <p className="text-gray-600 mt-1">
                  Price: ₹{product.price.toLocaleString()}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-xl hover:bg-blue-700 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <h2 className="flex mt-10 items-center justify-center gap-2 text-2xl font-bold">
        <IoCartOutline className="text-3xl" /> Cart
      </h2>

      {cart.length === 0 ? (
        <p className="mt-4 text-gray-600">🛒 Cart is Empty</p>
      ) : (
        <div className="mt-6 space-y-4 w-[70%] mx-auto">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-100 px-4 py-3 rounded-lg shadow"
            >
              <span className="font-medium">
                {item.name} - ₹{item.price.toLocaleString()} × {item.qty}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-8 h-8 flex items-center justify-center bg-teal-600 rounded-full text-white"
                >
                  +
                </button>
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-8 h-8 flex items-center justify-center bg-yellow-600 rounded-full text-white"
                >
                  -
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-8 h-8 flex items-center justify-center bg-red-600 rounded-full text-white"
                >
                  x
                </button>
              </div>
            </div>
          ))}

          {/* ✅ Total Section */}
          <div className="text-right font-bold text-xl mt-6 bg-white p-4 rounded-lg shadow">
            Total: ₹{total.toLocaleString()}
          </div>
        </div>
      )}
    </>
  );
}
