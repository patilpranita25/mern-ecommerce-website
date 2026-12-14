import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api/axios";

export default function Payment() {
  const { orderId } = useParams();

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = async () => {
    if (!orderId) {
      alert("Order ID not found");
      return;
    }

    // UPI validation
    if (paymentMethod === "UPI" && !upiId) {
      alert("Please enter UPI ID");
      return;
    }

    // Card validation
    if (paymentMethod === "CARD") {
      if (!cardNumber || !expiry || !cvv) {
        alert("Please enter all card details");
        return;
      }
    }

    try {
      setLoading(true);

      const response = await api.post("/payment/create", {
        orderId,
        paymentMethod,
        upiId:
          paymentMethod === "UPI"
            ? upiId
            : undefined,
        cardNumber:
          paymentMethod === "CARD"
            ? cardNumber
            : undefined,
      });

      console.log("PAYMENT RESPONSE:", response.data);

      alert("Payment successful!");

      navigate(`/order-success/${orderId}`);
    } catch (error) {
      console.error("PAYMENT ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Payment failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Payment
        </h1>

        <p className="text-gray-600 mb-5">
          Order ID:
        </p>

        <p className="font-semibold mb-6 break-all">
          {orderId}
        </p>

        {/* Payment Methods */}
        <h2 className="font-semibold text-lg mb-3">
          Select Payment Method
        </h2>

        <div className="space-y-3">

          {/* COD */}
          <label className="block border rounded-lg p-4 cursor-pointer">
            <input
              type="radio"
              name="paymentMethod"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="mr-2"
            />

            Cash on Delivery
          </label>

          {/* UPI */}
          <label className="block border rounded-lg p-4 cursor-pointer">
            <input
              type="radio"
              name="paymentMethod"
              value="UPI"
              checked={paymentMethod === "UPI"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="mr-2"
            />

            UPI
          </label>

          {/* Card */}
          <label className="block border rounded-lg p-4 cursor-pointer">
            <input
              type="radio"
              name="paymentMethod"
              value="CARD"
              checked={paymentMethod === "CARD"}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="mr-2"
            />

            Debit / Credit Card
          </label>

        </div>

        {/* UPI Details */}
        {paymentMethod === "UPI" && (
          <div className="mt-5">

            <label className="block font-semibold mb-2">
              UPI ID
            </label>

            <input
              type="text"
              placeholder="example@upi"
              value={upiId}
              onChange={(e) =>
                setUpiId(e.target.value)
              }
              className="w-full border p-3 rounded"
            />

          </div>
        )}

        {/* Card Details */}
        {paymentMethod === "CARD" && (
          <div className="mt-5 space-y-3">

            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(e.target.value)
              }
              className="w-full border p-3 rounded"
              maxLength="16"
            />

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) =>
                  setExpiry(e.target.value)
                }
                className="w-1/2 border p-3 rounded"
              />

              <input
                type="password"
                placeholder="CVV"
                value={cvv}
                onChange={(e) =>
                  setCvv(e.target.value)
                }
                className="w-1/2 border p-3 rounded"
                maxLength="3"
              />

            </div>

          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={loading}
          className="mt-6 w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold p-3 rounded"
        >
          {loading
            ? "Processing..."
            : paymentMethod === "COD"
            ? "Place Order"
            : "Pay Now"}
        </button>

      </div>

    </div>
  );
}