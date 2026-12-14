import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api/axios";

export default function Wishlist() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===============================
  // LOAD WISHLIST
  // ===============================

  const loadWishlist = async () => {
    if (!userId) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await api.get(
        `/wishlist/${userId}`
      );

      console.log("WISHLIST RESPONSE:", response.data);

      setProducts(response.data?.products || []);
    } catch (error) {
      console.error(
        "GET WISHLIST ERROR:",
        error.response?.data || error.message
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // INITIAL LOAD + REFRESH EVENT
  // ===============================

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    loadWishlist();

    const handleWishlistUpdated = () => {
      console.log("Wishlist updated - refreshing...");
      loadWishlist();
    };

    window.addEventListener(
      "wishlistUpdated",
      handleWishlistUpdated
    );

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        handleWishlistUpdated
      );
    };
  }, [userId]);

  // ===============================
  // REMOVE FROM WISHLIST
  // ===============================

  const removeFromWishlist = async (productId) => {
    try {
      await api.post("/wishlist/remove", {
        userId,
        productId,
      });

      // Immediately remove from screen
      setProducts((prev) =>
        prev.filter(
          (product) => product._id !== productId
        )
      );

      // Update Navbar count
      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

    } catch (error) {
      console.error(
        "REMOVE WISHLIST ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to remove product"
      );
    }
  };

  // ===============================
  // ADD TO CART
  // ===============================

  const addToCart = async (productId) => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/cart/add", {
        userId,
        productId,
      });

      window.dispatchEvent(
        new Event("cartUpdated")
      );

      alert("Product added to cart!");
    } catch (error) {
      console.error(
        "CART ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to add product"
      );
    }
  };

  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl animate-pulse">
            ❤️
          </div>

          <p className="text-lg text-gray-600 mt-4">
            Loading wishlist...
          </p>
        </div>
      </div>
    );
  }

  // ===============================
  // PAGE
  // ===============================

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="max-w-[1400px] mx-auto px-6 py-10">

        {/* =============================== */}
        {/* HEADER */}
        {/* =============================== */}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">

          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">
              My Wishlist ❤️
            </h1>

            <p className="text-gray-500 mt-2">
              Products you saved for later
            </p>
          </div>

          <Link
            to="/"
            className="mt-4 md:mt-0 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
          >
            Continue Shopping
          </Link>

        </div>

        {/* =============================== */}
        {/* EMPTY WISHLIST */}
        {/* =============================== */}

        {products.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">

            <div className="text-7xl mb-5">
              ♡
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-2">
              Save your favorite products here.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-xl font-semibold"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          /* =============================== */
          /* WISHLIST PRODUCTS */
          /* =============================== */

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((product) => (

              <div
                key={product._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition overflow-hidden"
              >

                {/* IMAGE */}

                <Link
                  to={`/product/${product._id}`}
                >
                  <div className="relative h-64 bg-gray-50 p-5">

                    {product?.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain hover:scale-105 transition"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}

                  </div>
                </Link>

                {/* DETAILS */}

                <div className="p-5">

                  <Link
                    to={`/product/${product._id}`}
                  >
                    <h2 className="font-bold text-lg text-gray-900 truncate hover:text-indigo-600">
                      {product?.title || "Product"}
                    </h2>
                  </Link>

                  <p className="text-sm text-gray-500 mt-1">
                    {product?.category || ""}
                  </p>

                  {/* PRICE */}

                  <p className="text-xl font-extrabold text-gray-900 mt-4">
                    ₹
                    {Number(
                      product?.price || 0
                    ).toLocaleString("en-IN")}
                  </p>

                  {/* BUTTONS */}

                  <div className="flex gap-2 mt-5">

                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product._id)
                      }
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-semibold"
                    >
                      🛒 Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(
                          product._id
                        )
                      }
                      className="w-12 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl text-xl"
                      title="Remove from Wishlist"
                    >
                      ♡
                    </button>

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