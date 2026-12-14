import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../api/axios";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");

  const userId = localStorage.getItem("userId");

  // ==========================================
  // LOAD PRODUCT
  // ==========================================

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);

        const response = await api.get("/products");

        console.log("PRODUCT DATA:", response.data);
        console.log("PRODUCT ID:", id);

        const products = Array.isArray(response.data)
          ? response.data
          : [];

        const foundProduct = products.find(
          (item) => String(item._id) === String(id)
        );

        if (!foundProduct) {
          console.error("Product not found");
          setProduct(null);
          return;
        }

        console.log("FOUND PRODUCT:", foundProduct);

        setProduct(foundProduct);

        // Set first image as selected image
        setSelectedImage(
          foundProduct.image ||
            foundProduct.images?.[0] ||
            ""
        );

      } catch (error) {
        console.error(
          "PRODUCT DETAILS ERROR:",
          error.response?.data || error.message
        );

        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // ==========================================
  // CREATE IMAGE LIST
  // ==========================================

  const getAllImages = () => {
    if (!product) {
      return [];
    }

    const images = [
      product.image,
      ...(Array.isArray(product.images)
        ? product.images
        : []),
    ];

    // Remove empty images and duplicate images
    return [
      ...new Set(
        images.filter(
          (image) =>
            image &&
            typeof image === "string" &&
            image.trim() !== ""
        )
      ),
    ];
  };

  const allImages = getAllImages();

  // ==========================================
  // ADD TO CART
  // ==========================================

  const addToCart = async () => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/cart/add", {
        userId,
        productId: product._id,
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
          "Failed to add product to cart"
      );
    }
  };

  // ==========================================
  // ADD TO WISHLIST
  // ==========================================

  const addToWishlist = async () => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await api.post("/wishlist/add", {
        userId,
        productId: product._id,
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

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">

          <div className="text-5xl mb-4">
            🛍️
          </div>

          <h2 className="text-xl font-semibold text-gray-700">
            Loading product...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait
          </p>

        </div>
      </div>
    );
  }

  // ==========================================
  // PRODUCT NOT FOUND
  // ==========================================

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

        <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">

          <div className="text-6xl mb-5">
            😕
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>

          <p className="text-gray-500 mt-3">
            Sorry, this product does not exist or
            may have been removed.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            ← Back to Shopping
          </Link>

        </div>

      </div>
    );
  }

  // ==========================================
  // PRODUCT DETAILS
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto">

        {/* ================================= */}
        {/* BACK BUTTON */}
        {/* ================================= */}

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium mb-6"
        >
          ← Back to Products
        </Link>

        {/* ================================= */}
        {/* PRODUCT CARD */}
        {/* ================================= */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          <div className="grid md:grid-cols-2">

            {/* ================================= */}
            {/* LEFT - IMAGE GALLERY */}
            {/* ================================= */}

            <div className="bg-gray-50 p-5 md:p-8">

              {/* ================================= */}
              {/* MAIN IMAGE */}
              {/* ================================= */}

              <div className="w-full h-[420px] md:h-[520px] bg-white rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100">

                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={product.title}
                    className="w-full h-full object-contain p-5 hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="text-gray-400 text-lg">
                    No Image Available
                  </div>
                )}

              </div>

              {/* ================================= */}
              {/* IMAGE THUMBNAILS */}
              {/* ================================= */}

              {allImages.length > 0 && (
                <div className="mt-5">

                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    Product Images
                  </p>

                  <div className="flex gap-3 overflow-x-auto pb-2">

                    {allImages.map(
                      (image, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() =>
                            setSelectedImage(image)
                          }
                          className={`
                            flex-shrink-0
                            w-20
                            h-20
                            sm:w-24
                            sm:h-24
                            rounded-xl
                            overflow-hidden
                            bg-white
                            border-2
                            transition
                            ${
                              selectedImage === image
                                ? "border-indigo-600 shadow-md ring-2 ring-indigo-100"
                                : "border-gray-200 hover:border-indigo-400"
                            }
                          `}
                        >

                          <img
                            src={image}
                            alt={`${product.title} ${
                              index + 1
                            }`}
                            className="w-full h-full object-contain p-2"
                          />

                        </button>
                      )
                    )}

                  </div>

                </div>
              )}

              {/* ================================= */}
              {/* IMAGE COUNT */}
              {/* ================================= */}

              {allImages.length > 1 && (
                <p className="text-xs text-gray-400 mt-2">
                  {allImages.length} product images available
                </p>
              )}

            </div>

            {/* ================================= */}
            {/* RIGHT - PRODUCT DETAILS */}
            {/* ================================= */}

            <div className="p-6 md:p-10 lg:p-12">

              {/* ================================= */}
              {/* CATEGORY */}
              {/* ================================= */}

              {product.category && (
                <span className="inline-block bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold">
                  {product.category}
                </span>
              )}

              {/* ================================= */}
              {/* TITLE */}
              {/* ================================= */}

              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-5 leading-tight">
                {product.title}
              </h1>

              {/* ================================= */}
              {/* RATING */}
              {/* ================================= */}

              <div className="flex items-center gap-3 mt-4">

                <span className="text-yellow-500 text-lg tracking-wide">
                  ★★★★★
                </span>

                <span className="text-gray-500 text-sm">
                  4.5 / 5
                </span>

              </div>

              {/* ================================= */}
              {/* DESCRIPTION */}
              {/* ================================= */}

              <p className="text-gray-600 leading-7 mt-6">
                {product.description}
              </p>

              {/* ================================= */}
              {/* PRICE */}
              {/* ================================= */}

              <div className="mt-7">

                <p className="text-sm text-gray-500">
                  Price
                </p>

                <p className="text-4xl font-extrabold text-indigo-600 mt-1">
                  ₹
                  {Number(
                    product.price || 0
                  ).toLocaleString("en-IN")}
                </p>

              </div>

              {/* ================================= */}
              {/* STOCK */}
              {/* ================================= */}

              <div className="mt-5">

                {Number(product.stock) > 0 ? (

                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-lg">

                    <span className="text-lg">
                      ✓
                    </span>

                    <span className="font-semibold">
                      In Stock
                    </span>

                    <span className="text-sm">
                      ({product.stock} available)
                    </span>

                  </div>

                ) : (

                  <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg">

                    <span className="text-lg">
                      ✕
                    </span>

                    <span className="font-semibold">
                      Out of Stock
                    </span>

                  </div>

                )}

              </div>

              {/* ================================= */}
              {/* BUTTONS */}
              {/* ================================= */}

              <div className="flex flex-col sm:flex-row gap-4 mt-8">

                {/* ADD TO CART */}

                <button
                  onClick={addToCart}
                  disabled={
                    Number(product.stock) <= 0
                  }
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-bold text-lg transition shadow-md hover:shadow-lg"
                >
                  🛒 Add to Cart
                </button>

                {/* WISHLIST */}

                <button
                  onClick={addToWishlist}
                  className="px-6 py-4 rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300 font-bold transition"
                >
                  ♡ Wishlist
                </button>

              </div>

              {/* ================================= */}
              {/* FEATURES */}
              {/* ================================= */}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t">

                {/* DELIVERY */}

                <div className="text-center">

                  <div className="w-12 h-12 mx-auto bg-indigo-50 rounded-full flex items-center justify-center text-2xl">
                    🚚
                  </div>

                  <p className="text-sm font-semibold mt-2">
                    Fast Delivery
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Quick & reliable
                  </p>

                </div>

                {/* PAYMENT */}

                <div className="text-center">

                  <div className="w-12 h-12 mx-auto bg-green-50 rounded-full flex items-center justify-center text-2xl">
                    🔒
                  </div>

                  <p className="text-sm font-semibold mt-2">
                    Secure Payment
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    100% secure
                  </p>

                </div>

                {/* RETURNS */}

                <div className="text-center">

                  <div className="w-12 h-12 mx-auto bg-orange-50 rounded-full flex items-center justify-center text-2xl">
                    🔄
                  </div>

                  <p className="text-sm font-semibold mt-2">
                    Easy Returns
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Hassle-free
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}