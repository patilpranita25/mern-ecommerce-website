import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Search state
  const [searchText, setSearchText] = useState("");

  const userId = localStorage.getItem("userId");

  // =========================
  // LOAD CART + WISHLIST
  // =========================

  useEffect(() => {
    const loadUserData = async () => {
      if (!userId) {
        setCartCount(0);
        setWishlistCount(0);
        return;
      }

      // =========================
      // LOAD CART
      // =========================

      try {
        const response = await api.get(`/cart/${userId}`);

        const items = response.data?.items || [];

        const total = items.reduce(
          (sum, item) =>
            sum + Number(item.quantity || 0),
          0
        );

        setCartCount(total);
      } catch (error) {
        console.error("ERROR LOADING CART:", error);
        setCartCount(0);
      }

      // =========================
      // LOAD WISHLIST
      // =========================

      try {
        const response = await api.get(
          `/wishlist/${userId}`
        );

        const products = response.data?.products || [];

        setWishlistCount(products.length);
      } catch (error) {
        console.error(
          "ERROR LOADING WISHLIST:",
          error
        );

        setWishlistCount(0);
      }
    };

    loadUserData();

    // =========================
    // CART UPDATED EVENT
    // =========================

    const handleCartUpdated = () => {
      loadUserData();
    };

    // =========================
    // WISHLIST UPDATED EVENT
    // =========================

    const handleWishlistUpdated = () => {
      loadUserData();
    };

    window.addEventListener(
      "cartUpdated",
      handleCartUpdated
    );

    window.addEventListener(
      "wishlistUpdated",
      handleWishlistUpdated
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdated
      );

      window.removeEventListener(
        "wishlistUpdated",
        handleWishlistUpdated
      );
    };
  }, [userId]);

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchText.trim();

    if (search === "") {
      navigate("/");
      return;
    }

    navigate(
      `/?search=${encodeURIComponent(search)}`
    );
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("userId");

    setCartCount(0);
    setWishlistCount(0);

    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-[1500px] mx-auto px-6 py-4">

        <div className="flex items-center justify-between gap-6">

          {/* ========================= */}
          {/* LOGO */}
          {/* ========================= */}

          <Link
            to="/"
            className="flex items-center gap-3 min-w-fit"
          >

            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg">
              🛍️
            </div>

            <div>

              <h1 className="text-2xl font-extrabold text-gray-900">
                Patil Store
              </h1>

              <p className="text-xs text-gray-500">
                Better Products. Happier You.
              </p>

            </div>

          </Link>

          {/* ========================= */}
          {/* SEARCH */}
          {/* ========================= */}

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl"
          >

            <div className="relative w-full">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                🔍
              </span>

              <input
                type="text"
                value={searchText}
                onChange={(e) =>
                  setSearchText(e.target.value)
                }
                placeholder="Search for products, brands and more..."
                className="w-full pl-12 pr-14 py-3 rounded-full border border-gray-200 bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
              />

              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition"
              >
                🔍
              </button>

            </div>

          </form>

          {/* ========================= */}
          {/* NAVIGATION */}
          {/* ========================= */}

          <div className="flex items-center gap-5">

            {/* HOME */}

            <Link
              to="/"
              className="hidden lg:flex flex-col items-center text-gray-700 hover:text-indigo-600 transition"
            >

              <span className="text-xl">
                ⌂
              </span>

              <span className="text-xs font-medium">
                Home
              </span>

            </Link>

            {/* ========================= */}
            {/* WISHLIST */}
            {/* ========================= */}

            {userId && (
              <Link
                to="/wishlist"
                className="relative hidden md:flex flex-col items-center text-gray-700 hover:text-red-500 transition"
              >

                <span className="text-xl">
                  ♡
                </span>

                <span className="text-xs font-medium">
                  Wishlist
                </span>

                {wishlistCount > 0 && (
                  <span className="absolute -top-1 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}

              </Link>
            )}

            {/* ========================= */}
            {/* MY ORDERS */}
            {/* ========================= */}

            {userId && (
              <Link
                to="/my-orders"
                className="hidden md:flex flex-col items-center text-gray-700 hover:text-indigo-600 transition"
              >

                <span className="text-xl">
                  🛍️
                </span>

                <span className="text-xs font-medium">
                  My Orders
                </span>

              </Link>
            )}

            {/* ========================= */}
            {/* CART */}
            {/* ========================= */}

            <Link
              to="/cart"
              className="relative flex flex-col items-center text-gray-700 hover:text-indigo-600 transition"
            >

              <span className="text-xl">
                🛒
              </span>

              <span className="text-xs font-medium">
                Cart
              </span>

              {cartCount > 0 && (
                <span className="absolute -top-1 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}

            </Link>

            {/* ========================= */}
            {/* USER */}
            {/* ========================= */}

            {userId ? (

              /* LOGOUT */

              <button
                onClick={logout}
                className="hidden md:flex flex-col items-center text-gray-700 hover:text-red-500 transition"
                title="Logout"
              >

                <span className="text-xl">
                  👤
                </span>

                <span className="text-xs font-medium">
                  Logout
                </span>

              </button>

            ) : (

              /* SIGNUP + LOGIN */

              <div className="flex items-center gap-4">

                {/* SIGNUP ICON */}

                <Link
                  to="/signup"
                  className="hidden md:flex flex-col items-center text-gray-700 hover:text-indigo-600 transition"
                  title="Sign Up"
                >

                  <span className="text-xl">
                    👤
                  </span>

                  <span className="text-xs font-medium">
                    Sign Up
                  </span>

                </Link>

                {/* LOGIN BUTTON */}

                <Link
                  to="/login"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow-md"
                >
                  Login
                </Link>

              </div>

            )}

          </div>

        </div>

      </div>

    </nav>
  );
}