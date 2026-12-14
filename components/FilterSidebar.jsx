import React from "react";

export default function FilterSidebar({
  search,
  setSearch,
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  inStock,
  setInStock,
  clearFilters,
}) {
  return (
    <aside className="w-full md:w-64 bg-white border border-gray-200 rounded-lg p-5 shadow-sm">

      {/* Filter Heading */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">
          Filters
        </h2>

        <button
          onClick={clearFilters}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Clear All
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Search
        </label>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 bg-white"
        >
          <option value="">All Categories</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Shoes">Shoes</option>
          <option value="Beauty">Beauty</option>
          <option value="Home">Home</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Price Range
        </label>

        <div className="flex gap-2">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            min="0"
            className="w-1/2 border border-gray-300 rounded px-2 py-2"
          />

          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            min="0"
            className="w-1/2 border border-gray-300 rounded px-2 py-2"
          />
        </div>
      </div>

      {/* Stock */}
      <div className="mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="w-4 h-4"
          />

          <span className="font-medium">
            In Stock Only
          </span>
        </label>
      </div>

      {/* Apply Button */}
      <button
        onClick={() => {}}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold"
      >
        Apply Filters
      </button>

    </aside>
  );
}