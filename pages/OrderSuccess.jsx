import { useNavigate, useParams } from "react-router";

export default function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full text-center">

        {/* Success Icon */}
        <div className="mx-auto mb-5 flex items-center justify-center w-20 h-20 rounded-full bg-green-100">
          <span className="text-4xl text-green-600">
            ✓
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mt-4">
          Thank you for your order.
        </p>

        {/* Order ID */}
        <div className="mt-6 bg-gray-50 border rounded-lg p-4">
          <p className="text-sm text-gray-500">
            Your Order ID
          </p>

          <p className="font-semibold text-gray-800 mt-1 break-all">
            {id}
          </p>
        </div>

        {/* Continue Shopping */}
        <button
          onClick={goHome}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </button>

      </div>
    </div>
  );
}