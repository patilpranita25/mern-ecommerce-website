import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Checkout() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [cart, setCart] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");

  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  // Load cart and addresses
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const loadCheckoutData = async () => {
      try {
        const [cartResponse, addressResponse] = await Promise.all([
          api.get(`/cart/${userId}`),
          api.get(`/address/${userId}`),
        ]);

        const cartItems = Array.isArray(cartResponse.data)
          ? cartResponse.data
          : cartResponse.data?.items || [];

        const savedAddresses = Array.isArray(addressResponse.data)
          ? addressResponse.data
          : addressResponse.data?.addresses || [];

        setCart(cartItems);
        setAddresses(savedAddresses);

        if (savedAddresses.length > 0) {
          setSelectedAddress(savedAddresses[0]._id);
        }
      } catch (error) {
        console.error("CHECKOUT ERROR:", error);
        alert("Unable to load checkout details.");
      } finally {
        setLoading(false);
      }
    };

    loadCheckoutData();
  }, [userId, navigate]);

  // Calculate total
  const totalAmount = cart.reduce((total, item) => {
    const product = item.productId || item.product;

    return total + (product?.price || item.price || 0) * item.quantity;
  }, 0);

  // Continue to payment
  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!selectedAddress) {
      alert("Please select a delivery address.");
      return;
    }

    const address = addresses.find(
      (item) => String(item._id) === String(selectedAddress)
    );

    if (!address) {
      alert("Please select a valid address.");
      return;
    }

    try {
      setPlacingOrder(true);

      const response = await api.post("/order/place", {
        userId,
        address,
      });

      const orderId =
        response.data?.orderId ||
        response.data?.order?._id;

      if (!orderId) {
        throw new Error("Order ID was not returned by the server.");
      }

      // Save order details for Payment page
      localStorage.setItem("currentOrderId", orderId);
      localStorage.setItem("currentOrderAmount", totalAmount);

      // Navigate to Payment page
      navigate(`/payment/${orderId}`);

    } catch (error) {
      console.error(
        "PLACE ORDER ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to place order."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-10">
        Loading checkout...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      {/* DELIVERY ADDRESS */}

      <div className="bg-white shadow rounded-xl p-6 mb-6">

        <div className="flex justify-between items-center gap-3 mb-5">

          <h2 className="text-xl font-bold">
            Delivery Address
          </h2>

          <button
            onClick={() => navigate("/checkout-address")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add New Address
          </button>

        </div>

        {addresses.length > 0 ? (

          <div className="space-y-4">

            {addresses.map((address) => (

              <label
                key={address._id}
                className={`block border rounded-lg p-4 cursor-pointer ${
                  String(selectedAddress) === String(address._id)
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300"
                }`}
              >

                <div className="flex gap-3">

                  <input
                    type="radio"
                    name="deliveryAddress"
                    checked={
                      String(selectedAddress) === String(address._id)
                    }
                    onChange={() =>
                      setSelectedAddress(address._id)
                    }
                  />

                  <div>

                    <h3 className="font-bold text-lg">
                      {address.fullName}
                    </h3>

                    <p>{address.phone}</p>

                    <p>{address.addressLine}</p>

                    <p>
                      {address.city}, {address.state} - {address.pincode}
                    </p>

                    {String(selectedAddress) === String(address._id) && (
                      <span className="text-green-600 font-semibold text-sm">
                        ✓ Selected Address
                      </span>
                    )}

                  </div>

                </div>

              </label>

            ))}

          </div>

        ) : (

          <div className="text-center py-8 bg-gray-50 rounded-lg">

            <p className="text-gray-600">
              No saved delivery address found.
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Click Add New Address to continue.
            </p>

          </div>

        )}

      </div>

      {/* ORDER SUMMARY */}

      <div className="bg-white shadow rounded-xl p-6">

        <h2 className="text-xl font-bold mb-4">
          Order Summary
        </h2>

        {cart.length === 0 ? (

          <p className="text-gray-500">
            Your cart is empty.
          </p>

        ) : (

          <>

            {cart.map((item, index) => {

              const product = item.productId || item.product;

              return (
                <div
                  key={item._id || index}
                  className="flex justify-between border-b py-3"
                >

                  <span>
                    {product?.title || "Product"} × {item.quantity}
                  </span>

                  <span>
                    ₹{(product?.price || item.price || 0) * item.quantity}
                  </span>

                </div>
              );
            })}

            <div className="flex justify-between font-bold text-xl mt-5">

              <span>Total Amount</span>

              <span>₹{totalAmount}</span>

            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={
                placingOrder ||
                !selectedAddress ||
                cart.length === 0
              }
              className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg mt-6 disabled:bg-gray-400"
            >

              {placingOrder
                ? "Processing..."
                : "Continue to Payment"}

            </button>

          </>

        )}

      </div>

    </div>
  );
}