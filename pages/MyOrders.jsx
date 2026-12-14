import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api/axios";

export default function MyOrders() {
  const userId = localStorage.getItem("userId");

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await api.get(
          `/order/my-orders/${userId}`
        );

        console.log("My Orders:", response.data);

        setOrders(response.data);
      } catch (error) {
        console.error(
          "MY ORDERS ERROR:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-lg">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="flex justify-between items-center mb-6">

          <div>
            <h1 className="text-3xl font-bold">
              My Orders
            </h1>

            <p className="text-gray-500">
              View your previous orders
            </p>
          </div>

          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
          >
            Continue Shopping
          </Link>

        </div>


        {/* No Orders */}
        {orders.length === 0 ? (

          <div className="bg-white rounded-lg shadow p-10 text-center">

            <div className="text-6xl mb-4">
              📦
            </div>

            <h2 className="text-2xl font-semibold">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/"
              className="inline-block mt-5 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-lg shadow-md p-5"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row justify-between border-b pb-4 mb-4">

                  <div>

                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <p className="font-semibold break-all">
                      {order._id}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Ordered on{" "}
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString("en-IN")}
                    </p>

                  </div>


                  {/* Order Status */}
                  <div className="mt-3 md:mt-0">

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        order.status === "Placed"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.status || "Placed"}
                    </span>

                  </div>

                </div>


                {/* Products */}
                <div className="space-y-4">

                  {order.items.map((item) => {

                    const product = item.productId;

                    return (
                      <div
                        key={item._id}
                        className="flex gap-4 border-b pb-4"
                      >

                        {/* Product Image */}
                        <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden">

                          {product?.image ? (
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">
                              No Image
                            </div>
                          )}

                        </div>


                        {/* Product Information */}
                        <div className="flex-1">

                          <h3 className="font-semibold text-lg">
                            {product?.title || "Product"}
                          </h3>

                          <p className="text-gray-500 mt-1">
                            Quantity: {item.quantity}
                          </p>

                          <p className="font-semibold mt-2">
                            ₹
                            {Number(
                              item.price || 0
                            ).toLocaleString("en-IN")}
                          </p>

                        </div>

                      </div>
                    );
                  })}

                </div>


                {/* Address */}
                <div className="border-t mt-5 pt-4">

                  <h3 className="font-semibold mb-2">
                    Delivery Address
                  </h3>

                  <p>
                    {order.address?.fullName}
                  </p>

                  <p className="text-gray-600">
                    {order.address?.addressLine},{" "}
                    {order.address?.city},{" "}
                    {order.address?.state} -{" "}
                    {order.address?.pincode}
                  </p>

                  <p className="text-gray-600">
                    Phone: {order.address?.phone}
                  </p>

                </div>


                {/* Bottom Section */}
                <div className="border-t mt-5 pt-4 flex justify-between items-center">

                  <div>

                    <p className="text-sm text-gray-500">
                      Payment Method
                    </p>

                    <p className="font-semibold">
                      {order.paymentMethod || "COD"}
                    </p>

                  </div>


                  <div className="text-right">

                    <p className="text-gray-500">
                      Total Amount
                    </p>

                    <p className="text-2xl font-bold">
                      ₹
                      {Number(
                        order.totalAmount || 0
                      ).toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}