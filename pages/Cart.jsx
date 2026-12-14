import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Cart() {
    const userId = localStorage.getItem("userId");

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    // Load cart
    const loadCart = async () => {
        try {
            setLoading(true);
            setError("");

            if (!userId) {
                setCart({ items: [] });
                return;
            }

            console.log("User ID:", userId);

            const res = await api.get(`/cart/${userId}`);

            console.log("Cart response:", res.data);

            setCart(res.data);
        } catch (error) {
            console.error(
                "Cart error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to load cart"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCart();
    }, [userId]);

    // Remove item
    const removeItem = async (productId) => {
        try {
            await api.post("/cart/remove", {
                userId,
                productId
            });

            await loadCart();

            window.dispatchEvent(
                new Event("cartUpdated")
            );
        } catch (error) {
            console.error(
                "Remove error:",
                error.response?.data || error.message
            );
        }
    };

    // Update quantity
    const updateQty = async (productId, quantity) => {
        try {
            if (quantity === 0) {
                await removeItem(productId);
                return;
            }

            await api.post("/cart/update", {
                userId,
                productId,
                quantity
            });

            await loadCart();

            window.dispatchEvent(
                new Event("cartUpdated")
            );
        } catch (error) {
            console.error(
                "Update quantity error:",
                error.response?.data || error.message
            );
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="p-6 text-lg">
                Loading...
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="p-6">
                <p className="text-red-500 font-semibold">
                    Error: {error}
                </p>

                <button
                    onClick={loadCart}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Try Again
                </button>
            </div>
        );
    }

    // Safety check
    if (!cart || !cart.items) {
        return (
            <div className="p-6">
                Your Cart is empty.
            </div>
        );
    }

    // Empty cart
    if (cart.items.length === 0) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-6">
                    Your Cart
                </h1>

                <p>Your Cart is empty.</p>
            </div>
        );
    }

    // Calculate total
    const total = cart.items.reduce(
        (sum, item) =>
            sum +
            Number(item.productId.price) *
            item.quantity,
        0
    );

    return (
        <div className="max-w-4xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-6">
                Your Cart
            </h1>

            <div className="space-y-4">

                {cart.items.map((item) => (
                    <div
                        key={item.productId._id}
                        className="flex items-center justify-between p-4 border rounded"
                    >

                        {/* Product */}
                        <div className="flex items-center gap-4">

                            <img
                                src={item.productId.image}
                                alt={item.productId.title}
                                className="w-16 h-16 object-cover rounded"
                            />

                            <div>
                                <h2 className="text-lg font-semibold">
                                    {item.productId.title}
                                </h2>

                                <p className="text-gray-600">
                                    ₹
                                    {Number(
                                        item.productId.price
                                    ).toFixed(2)}
                                </p>
                            </div>

                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-2">

                            <button
                                onClick={() =>
                                    updateQty(
                                        item.productId._id,
                                        item.quantity - 1
                                    )
                                }
                                className="px-3 py-1 bg-gray-200 rounded"
                            >
                                -
                            </button>

                            <span>
                                {item.quantity}
                            </span>

                            <button
                                onClick={() =>
                                    updateQty(
                                        item.productId._id,
                                        item.quantity + 1
                                    )
                                }
                                className="px-3 py-1 bg-gray-200 rounded"
                            >
                                +
                            </button>

                        </div>

                        {/* Item total */}
                        <p className="font-semibold">
                            ₹
                            {(
                                Number(item.productId.price) *
                                item.quantity
                            ).toFixed(2)}
                        </p>

                        {/* Remove */}
                        <button
                            onClick={() =>
                                removeItem(item.productId._id)
                            }
                            className="text-red-500 hover:text-red-700"
                        >
                            Remove
                        </button>

                    </div>
                ))}

                {/* Total */}
                <div className="text-right border-t pt-4">
                    <h2 className="text-xl font-bold">
                        Total: ₹{total.toFixed(2)}
                    </h2>
                </div>

            </div>
            <button onClick={()=> navigate("/checkout-address")} className="w-full bg-blue-500 text-white p-2 rounded">
                Proceed to Checkout
            </button>
        </div>
    );
}