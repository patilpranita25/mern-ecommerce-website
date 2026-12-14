import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import api from "../api/axios";

export default function Home() {
  const [products, setProducts] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";

    setSearch(urlSearch);

    const loadProducts = async () => {
      try {
        setLoading(true);

        const response = await api.get("/products", {
          params: {
            search: urlSearch,
            category: category,
          },
        });

        console.log("================================");
        console.log("SEARCH:", urlSearch);
        console.log("CATEGORY:", category);
        console.log("PRODUCTS:", response.data);
        console.log("================================");

        setProducts(
          Array.isArray(response.data)
            ? response.data
            : []
        );
      } catch (error) {
        console.error(
          "PRODUCT ERROR:",
          error.response?.data || error.message
        );

        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [searchParams, category]);

  // =====================================================
  // CATEGORY CHANGE
  // =====================================================

  const changeCategory = (value) => {
    console.log("Selected category:", value);

    setCategory(value);

    // Clear search when category is selected
    setSearch("");

    setSearchParams({});
  };

  // =====================================================
  // CLEAR SEARCH
  // =====================================================

  const clearSearch = () => {
    setSearch("");
    setCategory("");
    setSearchParams({});
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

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

  // =====================================================
  // ADD TO WISHLIST
  // =====================================================

  const addToWishlist = async (productId) => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/wishlist/add", {
        userId,
        productId,
      });

      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      alert("❤️ Added to wishlist!");
    } catch (error) {
      console.error(
        "WISHLIST ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to add to wishlist"
      );
    }
  };

  // =====================================================
  // SCROLL TO PRODUCTS
  // =====================================================

  const scrollToProducts = () => {
    document
      .getElementById("products")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  // =====================================================
  // CATEGORY DATA
  // =====================================================

  const categories = [
    {
      name: "Mobiles",
      icon: "📱",
    },
    {
      name: "Laptops",
      icon: "💻",
    },
    {
      name: "Headphones",
      icon: "🎧",
    },
    {
      name: "Earbuds",
      icon: "🎵",
    },
    {
      name: "Electronics",
      icon: "⚡",
    },
    {
      name: "Fashion",
      icon: "👕",
    },
    {
      name: "Beauty",
      icon: "💄",
    },
    {
      name: "Home",
      icon: "🏠",
    },
    {
      name: "Perfume",
      icon: "🌸",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="max-w-[1500px] mx-auto px-6 pt-6">

        <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-100 via-purple-100 to-blue-100">

          <div className="grid md:grid-cols-2 items-center">

            {/* LEFT */}

            <div className="p-10 md:p-14">

              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
                Welcome to Patil Store
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-3 leading-tight">

                Discover

                <span className="text-indigo-600">
                  {" "}Amazing Products
                </span>

              </h1>

              <p className="text-gray-600 text-lg mt-5 max-w-lg">
                Shop top-quality products at amazing
                prices. Fast delivery, secure payment
                and easy returns.
              </p>

              <div className="flex flex-wrap gap-4 mt-7">

                <button
                  onClick={scrollToProducts}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-full font-semibold shadow-lg transition"
                >
                  Shop Now →
                </button>

                <div className="flex items-center gap-3 text-gray-600">

                  <span>✓</span>
                  <span>Top Brands</span>

                  <span>•</span>

                  <span>Best Prices</span>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="hidden md:flex justify-center items-center p-8">

              <div className="relative">

                <div className="w-72 h-72 rounded-full bg-white/60 absolute"></div>

                <div className="relative z-10 text-[150px]">
                  🛍️
                </div>

                <div className="absolute -bottom-2 -right-8 bg-white px-5 py-3 rounded-2xl shadow-lg">

                  <p className="text-xs text-gray-500">
                    Special Offer
                  </p>

                  <p className="font-bold text-indigo-600">
                    Up to 50% OFF
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* BENEFITS */}
      {/* ================================================= */}

      <section className="max-w-[1500px] mx-auto px-6 mt-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* FREE SHIPPING */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">

            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-2xl">
              🚚
            </div>

            <div>

              <h3 className="font-bold">
                Free Shipping
              </h3>

              <p className="text-sm text-gray-500">
                On orders above ₹499
              </p>

            </div>

          </div>

          {/* SECURE PAYMENT */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">

            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl">
              🔒
            </div>

            <div>

              <h3 className="font-bold">
                Secure Payment
              </h3>

              <p className="text-sm text-gray-500">
                100% secure checkout
              </p>

            </div>

          </div>

          {/* EASY RETURNS */}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">

            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-2xl">
              🔄
            </div>

            <div>

              <h3 className="font-bold">
                Easy Returns
              </h3>

              <p className="text-sm text-gray-500">
                Hassle-free returns
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* PRODUCTS */}
      {/* ================================================= */}

      <section
        id="products"
        className="max-w-[1500px] mx-auto px-6 py-8"
      >

        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-7">

          {/* ================================================= */}
          {/* SIDEBAR */}
          {/* ================================================= */}

          <aside className="hidden lg:block">

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

              <div className="bg-indigo-600 text-white px-5 py-4 font-bold">
                ▦ All Categories
              </div>

              <div className="p-3">

                {/* ALL */}

                <button
                  type="button"
                  onClick={() => changeCategory("")}
                  className={`w-full flex justify-between items-center px-4 py-3 rounded-xl text-left transition ${
                    category === ""
                      ? "bg-indigo-50 text-indigo-600 font-semibold"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >

                  <span>
                    🛍️ All Categories
                  </span>

                  <span>›</span>

                </button>

                {/* CATEGORIES */}

                {categories.map((item) => (

                  <button
                    type="button"
                    key={item.name}
                    onClick={() =>
                      changeCategory(item.name)
                    }
                    className={`w-full flex justify-between items-center px-4 py-3 rounded-xl text-left transition ${
                      category === item.name
                        ? "bg-indigo-50 text-indigo-600 font-semibold"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >

                    <span>
                      {item.icon} {item.name}

                      {item.name === "Home" &&
                        " & Living"}
                    </span>

                    <span>›</span>

                  </button>

                ))}

              </div>

            </div>

            {/* SPECIAL OFFER */}

            <div className="mt-5 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white p-6 shadow-lg">

              <div className="text-4xl mb-4">
                🎁
              </div>

              <h3 className="text-2xl font-extrabold">
                Special Offer
              </h3>

              <p className="text-white/80 text-sm mt-2 leading-6">
                Get up to 50% OFF on selected products.
              </p>

              <div className="mt-4 bg-white/10 rounded-xl p-3 border border-white/20">

                <p className="text-xs text-white/70">
                  Limited Time Offer
                </p>

                <p className="text-lg font-bold">
                  Up to 50% OFF 🔥
                </p>

              </div>

              <button
                onClick={scrollToProducts}
                className="mt-5 bg-white text-indigo-600 hover:bg-gray-100 px-5 py-3 rounded-xl font-bold transition w-full"
              >
                Shop Now →
              </button>

            </div>

          </aside>

          {/* ================================================= */}
          {/* PRODUCT AREA */}
          {/* ================================================= */}

          <div>

            {/* ================================================= */}
            {/* CATEGORY CHIPS */}
            {/* ================================================= */}

            <div className="flex flex-wrap gap-3 mb-6">

              {/* ALL */}

              <button
                type="button"
                onClick={() => changeCategory("")}
                className={`px-5 py-2.5 rounded-full font-medium transition ${
                  category === ""
                    ? "bg-indigo-600 text-white shadow"
                    : "bg-white text-gray-600 border hover:bg-indigo-50"
                }`}
              >
                🛍️ All Categories
              </button>

              {/* CATEGORIES */}

              {categories.map((item) => (

                <button
                  type="button"
                  key={item.name}
                  onClick={() =>
                    changeCategory(item.name)
                  }
                  className={`px-5 py-2.5 rounded-full font-medium transition ${
                    category === item.name
                      ? "bg-indigo-600 text-white shadow"
                      : "bg-white text-gray-600 border hover:bg-indigo-50"
                  }`}
                >
                  {item.icon} {item.name}
                </button>

              ))}

            </div>

            {/* ================================================= */}
            {/* CURRENT FILTER */}
            {/* ================================================= */}

            <div className="flex justify-between items-center mb-5">

              <div>

                <h2 className="text-2xl font-bold text-gray-900">

                  {search
                    ? `Search Results for "${search}"`
                    : category === "Electronics"
                    ? "Electronics Products"
                    : category
                    ? `${category} Products`
                    : "Popular Products"}

                </h2>

                <p className="text-gray-500 text-sm mt-1">

                  {search
                    ? "Products matching your search"
                    : category === "Electronics"
                    ? "Mobiles, Laptops, Headphones, Earbuds and more"
                    : category
                    ? `Showing products from ${category}`
                    : "Explore our best-selling products"}

                </p>

              </div>

              <span className="text-sm text-gray-500">
                {products.length} Products
              </span>

            </div>

            {/* ================================================= */}
            {/* LOADING */}
            {/* ================================================= */}

            {loading ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {[1, 2, 3, 4, 5, 6].map(
                  (item) => (

                    <div
                      key={item}
                      className="bg-white rounded-2xl h-96 animate-pulse"
                    />

                  )
                )}

              </div>

            ) : products.length === 0 ? (

              /* ================================================= */
              /* NO PRODUCTS */
              /* ================================================= */

              <div className="bg-white rounded-2xl p-12 text-center">

                <div className="text-6xl">
                  🔍
                </div>

                <h2 className="text-xl font-bold mt-4">
                  No Products Found
                </h2>

                <p className="text-gray-500 mt-2">
                  Try another category or search.
                </p>

                <button
                  onClick={clearSearch}
                  className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
                >
                  Show All Products
                </button>

              </div>

            ) : (

              /* ================================================= */
              /* PRODUCTS */
              /* ================================================= */

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {products.map((product) => (

                  <div
                    key={product._id}
                    className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden"
                  >

                    {/* IMAGE */}

                    <div className="relative bg-gray-50 h-64 p-5">

                      <Link
                        to={`/product/${product._id}`}
                      >

                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                        />

                      </Link>

                      {/* POPULAR */}

                      <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Popular
                      </span>

                      {/* WISHLIST */}

                      <button
                        type="button"
                        onClick={() =>
                          addToWishlist(product._id)
                        }
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-xl text-gray-600 hover:text-red-500 hover:bg-red-50 hover:scale-110 transition"
                        title="Add to Wishlist"
                      >
                        ♡
                      </button>

                    </div>

                    {/* DETAILS */}

                    <div className="p-5">

                      <Link
                        to={`/product/${product._id}`}
                      >

                        <h3 className="font-bold text-gray-900 text-lg truncate hover:text-indigo-600">
                          {product.title}
                        </h3>

                      </Link>

                      <p className="text-sm text-gray-500 mt-1">
                        {product.category}
                      </p>

                      {/* RATING */}

                      <div className="flex items-center gap-2 mt-3">

                        <span className="text-yellow-500 text-sm">
                          ★★★★★
                        </span>

                        <span className="text-xs text-gray-400">
                          4.5
                        </span>

                      </div>

                      {/* PRICE + CART */}

                      <div className="flex items-center justify-between mt-4">

                        <p className="text-xl font-extrabold text-gray-900">

                          ₹
                          {Number(
                            product.price || 0
                          ).toLocaleString("en-IN")}

                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            addToCart(product._id)
                          }
                          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition"
                        >
                          🛒 Add
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* BOTTOM OFFER */}
      {/* ================================================= */}

      <section className="max-w-[1500px] mx-auto px-6 pb-10">

        <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 text-white">

          <div className="grid md:grid-cols-2 items-center">

            <div className="p-8 md:p-12">

              <p className="text-white/80 uppercase tracking-widest text-sm font-semibold">
                Limited Time Deal
              </p>

              <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
                Big Savings Are Here! 🎉
              </h2>

              <p className="text-white/80 mt-3 max-w-lg">
                Grab your favourite products before
                the offer ends. Enjoy amazing discounts
                only at Patil Store.
              </p>

              <button
                onClick={scrollToProducts}
                className="mt-6 bg-white text-indigo-600 hover:bg-gray-100 px-7 py-3 rounded-xl font-bold transition"
              >
                Explore Offers →
              </button>

            </div>

            <div className="hidden md:flex justify-center items-center">

              <div className="text-[130px]">
                🛍️
              </div>

              <div className="text-[80px] -ml-8">
                🎁
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="bg-gray-900 text-white mt-10">

        <div className="max-w-[1500px] mx-auto px-6 py-10">

          <div className="grid md:grid-cols-4 gap-8">

            {/* BRAND */}

            <div>

              <h2 className="text-2xl font-bold">
                🛍️ Patil Store
              </h2>

              <p className="text-gray-400 mt-3 text-sm">
                Better products. Happier you.
              </p>

            </div>

            {/* QUICK LINKS */}

            <div>

              <h3 className="font-bold mb-3">
                Quick Links
              </h3>

              <div className="space-y-2 text-gray-400 text-sm">

                <Link
                  to="/"
                  className="block hover:text-white"
                >
                  Home
                </Link>

                <a
                  href="#products"
                  className="block hover:text-white"
                >
                  Products
                </a>

                <Link
                  to="/wishlist"
                  className="block hover:text-white"
                >
                  Wishlist
                </Link>

                <Link
                  to="/my-orders"
                  className="block hover:text-white"
                >
                  My Orders
                </Link>

              </div>

            </div>

            {/* CUSTOMER SERVICE */}

            <div>

              <h3 className="font-bold mb-3">
                Customer Service
              </h3>

              <div className="space-y-2 text-gray-400 text-sm">

                <p>Contact Us</p>
                <p>Shipping</p>
                <p>Returns</p>
                <p>Privacy Policy</p>

              </div>

            </div>

            {/* FOLLOW */}

            <div>

              <h3 className="font-bold mb-3">
                Follow Us
              </h3>

              <div className="flex gap-3 text-2xl">
                📘
                📸
                🐦
              </div>

            </div>

          </div>

          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
            © 2026 Patil Store. All rights reserved.
          </div>

        </div>

      </footer>

    </div>
  );
}