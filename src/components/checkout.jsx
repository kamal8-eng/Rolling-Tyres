import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed successfully! Total: $${total}`);
    clearCart(); 
    navigate("/"); 
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Checkout</h2>

        <div className="bg-white p-6 rounded-lg shadow-md">
          {cart.length === 0 ? (
            <p className="text-gray-500 mb-6 text-center">Your cart is empty.</p>
          ) : (
            <>
              <h3 className="text-2xl font-semibold mb-4">Order Summary</h3>
              <ul className="divide-y divide-gray-200 mb-6">
                {cart.map((item) => (
                  <li key={item.uid} className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-md border" />
                      <span>{item.title}</span>
                    </div>
                    <span className="font-bold">${item.price.toFixed(2)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-between font-bold text-xl mb-6">
                <span>Total:</span>
                <span>${total}</span>
              </div>

              <h3 className="text-2xl font-semibold mb-4">Your Details</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={form.cardNumber}
                  onChange={handleChange}
                  className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                  required
                />
                <div className="flex gap-4">
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={handleChange}
                    className="w-1/2 border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                    required
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={form.cvv}
                    onChange={handleChange}
                    className="w-1/2 border px-4 py-2 rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
                    required
                  />
                </div>
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition w-full">
                  Place Order
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
