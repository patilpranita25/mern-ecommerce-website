import { useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // =========================
  // LOGIN
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });

      console.log("LOGIN RESPONSE:", response.data);

      // =========================
      // GET USER ID
      // =========================

      const loggedInUserId =
        response.data?.userId ||
        response.data?.user?._id ||
        response.data?.user?.id ||
        response.data?._id ||
        response.data?.id;

      console.log("USER ID:", loggedInUserId);

      // =========================
      // CHECK USER ID
      // =========================

      if (!loggedInUserId) {
        console.error(
          "USER ID NOT FOUND:",
          response.data
        );

        setError(
          "Login successful, but user ID was not returned by the server."
        );

        return;
      }

      // =========================
      // SAVE USER ID
      // =========================

      localStorage.setItem(
        "userId",
        String(loggedInUserId)
      );

      // =========================
      // SAVE TOKEN IF AVAILABLE
      // =========================

      if (response.data?.token) {
        localStorage.setItem(
          "token",
          response.data.token
        );
      }

      // =========================
      // VERIFY LOGIN
      // =========================

      console.log(
        "USER ID SAVED:",
        localStorage.getItem("userId")
      );

      // =========================
      // UPDATE CART
      // =========================

      window.dispatchEvent(
        new Event("cartUpdated")
      );

      // =========================
      // UPDATE WISHLIST
      // =========================

      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      // =========================
      // GO TO HOME
      // =========================

      navigate("/", {
        replace: true,
      });

    } catch (error) {
      console.error(
        "LOGIN ERROR:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-90px)] bg-gray-50 flex items-center justify-center p-4 md:p-8">

      {/* =============================== */}
      {/* MAIN LOGIN CARD */}
      {/* =============================== */}

      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* =============================== */}
        {/* LEFT SIDE */}
        {/* =============================== */}

        <div className="lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100">

          {/* Decorative Circles */}

          <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-300/30 rounded-full"></div>

          <div className="absolute top-1/3 -right-20 w-72 h-72 bg-indigo-300/30 rounded-full"></div>

          <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-blue-300/30 rounded-full"></div>

          {/* Background Icons */}

          <div className="absolute inset-0 opacity-20 text-indigo-600">

            <span className="absolute top-10 left-10 text-4xl">
              🛍️
            </span>

            <span className="absolute top-28 right-16 text-3xl">
              🛒
            </span>

            <span className="absolute top-1/2 left-12 text-3xl">
              🎁
            </span>

            <span className="absolute bottom-28 right-16 text-4xl">
              🛍️
            </span>

            <span className="absolute bottom-12 left-28 text-3xl">
              ✨
            </span>

          </div>

          {/* LEFT CONTENT */}

          <div className="relative z-10 h-full min-h-[650px] flex flex-col justify-between p-8 md:p-12">

            {/* LOGO */}

            <div>

              <Link
                to="/"
                className="inline-flex items-center gap-3"
              >

                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-2xl shadow-lg">
                  🛍️
                </div>

                <div>

                  <h2 className="text-xl font-extrabold text-gray-900">
                    Patil Store
                  </h2>

                  <p className="text-xs text-gray-500">
                    Better Products. Happier You.
                  </p>

                </div>

              </Link>

            </div>

            {/* MAIN MESSAGE */}

            <div className="max-w-md">

              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
                Welcome Back
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-3">

                Good Products.
                <br />

                <span className="text-indigo-600">
                  Great Vibes.
                </span>

              </h1>

              <p className="text-gray-600 mt-5 text-lg leading-7">
                Login to experience a better shopping
                journey with Patil Store.
              </p>

              {/* FEATURES */}

              <div className="space-y-4 mt-8">

                {/* FEATURE 1 */}

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    🚚
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Fast Delivery
                    </h3>

                    <p className="text-sm text-gray-500">
                      Get your products quickly
                    </p>

                  </div>

                </div>

                {/* FEATURE 2 */}

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    🔒
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Secure Payment
                    </h3>

                    <p className="text-sm text-gray-500">
                      Your information is protected
                    </p>

                  </div>

                </div>

                {/* FEATURE 3 */}

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    ❤️
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Easy Shopping
                    </h3>

                    <p className="text-sm text-gray-500">
                      Simple and enjoyable shopping
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* SHOPPING ILLUSTRATION */}

            <div className="hidden md:flex justify-center items-end h-28">

              <div className="relative">

                <div className="text-[100px] leading-none">
                  🛍️
                </div>

                <div className="absolute -right-20 bottom-0 text-6xl">
                  🎁
                </div>

                <div className="absolute -left-16 bottom-2 text-5xl">
                  🛒
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* =============================== */}
        {/* RIGHT SIDE */}
        {/* =============================== */}

        <div className="lg:w-1/2 bg-white flex items-center justify-center p-6 md:p-12">

          <div className="w-full max-w-md">

            {/* HEADING */}

            <div className="mb-8">

              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Login
              </h2>

              <p className="text-gray-500 mt-2">
                Welcome back! Please login to your
                account.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                ⚠️ {error}
              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* EMAIL */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    ✉️
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    🔒
                  </span>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full pl-12 pr-12 py-3.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600"
                  >
                    {showPassword
                      ? "🙈"
                      : "👁️"}
                  </button>

                </div>

              </div>

              {/* REMEMBER + FORGOT */}

              <div className="flex items-center justify-between">

                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">

                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-indigo-600"
                  />

                  Remember me

                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >

                {loading ? (
                  "Logging in..."
                ) : (
                  <>
                    Login
                    <span className="ml-2">
                      →
                    </span>
                  </>
                )}

              </button>

            </form>

            {/* OR */}

            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-gray-200"></div>

              <span className="text-sm text-gray-400">
                OR
              </span>

              <div className="flex-1 h-px bg-gray-200"></div>

            </div>

            {/* GOOGLE */}

            <button
              type="button"
              className="w-full border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 py-3 rounded-xl font-semibold text-gray-700 transition flex items-center justify-center gap-3"
            >

              <span className="text-lg">
                G
              </span>

              Continue with Google

            </button>

            {/* SIGN UP */}

            <p className="text-center text-sm text-gray-500 mt-7">

              Don't have an account?

              <Link
                to="/signup"
                className="ml-1 text-indigo-600 font-bold hover:text-indigo-700"
              >
                Sign Up
              </Link>

            </p>

            {/* BACK HOME */}

            <Link
              to="/"
              className="flex justify-center items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mt-6"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}