import { useState } from "react";
import { Link } from "react-router";
import api from "../api/axios";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      setLoading(true);

      const response = await api.post("/auth/signup", form);
      setMsg(response.data.message || "Account created successfully!");
      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (err) {
      setMsg(
        err.response?.data?.message || "Unable to create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-4 py-10">
      <div className="w-full max-w-md">

        {/* Signup Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">

          {/* Logo */}
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg">
              <span className="text-4xl">🛍️</span>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold text-center text-gray-900">
            Create Account
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Join Patil Store and start shopping!
          </p>

          {/* Message */}
          {msg && (
            <div className="mb-5 rounded-lg bg-indigo-50 border border-indigo-100 p-3 text-center text-sm text-indigo-700">
              {msg}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                required
                minLength={6}
              />

              <p className="text-xs text-gray-400 mt-2">
                Password must contain at least 6 characters.
              </p>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg shadow-md hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          {/* Login Link */}
          <div className="text-center mt-7">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-indigo-600 hover:text-purple-700 transition"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          🛒 Patil Store — Better Products. Happier You.
        </p>

      </div>
    </div>
  );
}