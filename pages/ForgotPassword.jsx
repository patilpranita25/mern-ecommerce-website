import { useState } from "react";
import { Link } from "react-router";
import api from "../api/axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(
        response.data?.message ||
          "If an account exists with this email, you will receive password reset instructions."
      );
    } catch (error) {
      console.error(
        "FORGOT PASSWORD ERROR:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-90px)] bg-gray-50 flex items-center justify-center p-4 md:p-8">

      {/* MAIN CARD */}

      <div className="w-full max-w-6xl min-h-[620px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* ===================================== */}
        {/* LEFT SIDE */}
        {/* ===================================== */}

        <div className="lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100">

          {/* Decorative circles */}

          <div className="absolute -top-24 -left-24 w-72 h-72 bg-purple-300/30 rounded-full"></div>

          <div className="absolute top-1/3 -right-24 w-80 h-80 bg-indigo-300/30 rounded-full"></div>

          <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-blue-300/30 rounded-full"></div>

          {/* Background icons */}

          <div className="absolute inset-0 opacity-20">

            <span className="absolute top-14 left-12 text-4xl">
              🔐
            </span>

            <span className="absolute top-32 right-20 text-3xl">
              🔑
            </span>

            <span className="absolute top-1/2 left-16 text-3xl">
              🛍️
            </span>

            <span className="absolute bottom-28 right-20 text-4xl">
              🔒
            </span>

            <span className="absolute bottom-14 left-28 text-3xl">
              ✨
            </span>

          </div>

          {/* CONTENT */}

          <div className="relative z-10 h-full min-h-[620px] flex flex-col justify-between p-8 md:p-12">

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

            {/* MAIN CONTENT */}

            <div className="max-w-md">

              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
                Account Recovery
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-3">
                Forgot Your
                <br />

                <span className="text-indigo-600">
                  Password?
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-7 mt-5">
                Don't worry! It happens to everyone.
                Enter your email and we'll help you
                get back into your account.
              </p>

              {/* FEATURES */}

              <div className="space-y-4 mt-8">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    🔐
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Secure Recovery
                    </h3>

                    <p className="text-sm text-gray-500">
                      Your account remains protected
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    ✉️
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Email Instructions
                    </h3>

                    <p className="text-sm text-gray-500">
                      Receive easy reset instructions
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-white shadow flex items-center justify-center text-xl">
                    ❤️
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-900">
                      Get Back Shopping
                    </h3>

                    <p className="text-sm text-gray-500">
                      Continue your shopping journey
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* SHOPPING ICONS */}

            <div className="hidden md:flex justify-center items-end h-24">

              <div className="relative">

                <div className="text-[85px]">
                  🔐
                </div>

                <div className="absolute -right-16 bottom-0 text-5xl">
                  🛍️
                </div>

                <div className="absolute -left-14 bottom-0 text-4xl">
                  ✨
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================== */}
        {/* RIGHT SIDE */}
        {/* ===================================== */}

        <div className="lg:w-1/2 bg-white flex items-center justify-center p-6 md:p-12">

          <div className="w-full max-w-md">

            {/* ICON */}

            <div className="flex justify-center mb-6">

              <div className="w-20 h-20 rounded-2xl bg-indigo-100 flex items-center justify-center text-4xl">
                🔐
              </div>

            </div>

            {/* HEADING */}

            <div className="text-center mb-8">

              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Forgot Password?
              </h2>

              <p className="text-gray-500 mt-3">
                Enter your registered email address
                to reset your password.
              </p>

            </div>

            {/* SUCCESS MESSAGE */}

            {message && (
              <div className="mb-5 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
                ✅ {message}
              </div>
            )}

            {/* ERROR MESSAGE */}

            {error && (
              <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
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

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                    ✉️
                  </span>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                      setMessage("");
                    }}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
                  />

                </div>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >

                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Send Reset Instructions
                    <span className="ml-2">
                      →
                    </span>
                  </>
                )}

              </button>

            </form>

            {/* BACK TO LOGIN */}

            <div className="text-center mt-7">

              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700"
              >
                ← Back to Login
              </Link>

            </div>

            {/* BACK HOME */}

            <div className="text-center mt-4">

              <Link
                to="/"
                className="text-sm text-gray-500 hover:text-indigo-600"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}