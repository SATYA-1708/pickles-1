import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const Checkout = ({ cartItems = [] }) => {
  const [previewed, setPreviewed] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (cartItems.length) setPreviewed(true);
  };

  return (
    <div className="min-h-screen pt-28 px-5 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-10">
          <Link to="/cart" className="text-[#7A1E1E]">
            <FaArrowLeft />
          </Link>

          <h1 className="text-4xl font-bold text-[#7A1E1E]">
            Checkout
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-[#7A1E1E] mb-6">
              Checkout Preview
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <p>This is a portfolio demo. Delivery details are not required, and no payment or order will be processed.</p>

              {/* Payment Method */}
              <div>
                <h3 className="font-semibold text-lg mb-3">
                  Payment Method
                </h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      defaultChecked
                    />
                    Cash On Delivery
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                    />
                    UPI / GPay / PhonePe
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={!cartItems.length}
                className="w-full bg-[#7A1E1E] hover:bg-[#5d1515] text-white py-4 rounded-xl font-semibold transition"
              >
                Preview Order
              </button>
              <p role="status">
                {previewed ? 'Preview complete. No order was placed or payment made.' : !cartItems.length ? 'Add a sample product to your cart to try checkout.' : ''}
              </p>
            </form>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-3xl shadow-lg p-8 h-fit sticky top-28">
            <h2 className="text-2xl font-bold text-[#7A1E1E] mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <hr />

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between text-xl font-bold text-[#7A1E1E]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;