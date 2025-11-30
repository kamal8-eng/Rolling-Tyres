import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Remove item from cart
  const removeFromCart = (uid) => {
    const updatedCart = cart.filter(item => item.uid !== uid);
    setCart(updatedCart);
  };

  // Update quantity
  const updateQuantity = (uid, newQty) => {
    const updatedCart = cart.map(item => {
      if (item.uid === uid) return { ...item, quantity: newQty };
      return item;
    });
    setCart(updatedCart);
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  if (cart.length === 0) {
    return (
      <div className="py-12 text-center text-gray-600">
        Your cart is empty.
        <div className="mt-4">
          <Link to="/tyres" className="text-blue-600 underline hover:text-blue-800">
            Go back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Your Cart
        </h2>

        <ul className="divide-y divide-gray-200">
          {cart.map((item) => (
            <li key={item.uid} className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-md border" />
                <div>
                  <span className="font-semibold">{item.title}</span>
                  <div className="mt-1">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity || 1}
                      onChange={(e) => updateQuantity(item.uid, parseInt(e.target.value))}
                      className="w-16 border px-2 py-1 rounded"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-bold">
                  ${(item.price * (item.quantity || 1)).toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromCart(item.uid)}
                  className="text-red-500 font-bold hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-between items-center border-t pt-4">
          <span className="text-xl font-bold">Total: ${total.toFixed(2)}</span>
          <Link to="/checkout">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition">
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
