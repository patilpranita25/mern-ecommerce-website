import Product from "../models/product.js";

// ===============================
// Create Product
// ===============================
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ===============================
// Get Products
// Search + Category Filter
// ===============================
export const getProducts = async (req, res) => {
  try {
    const search = req.query.search?.trim() || "";
    const category = req.query.category?.trim() || "";

    let filter = {};

    // ===============================
    // SEARCH
    // Searches in:
    // title
    // description
    // category
    // ===============================

    if (search !== "") {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
        {
          category: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // ===============================
    // CATEGORY FILTER
    // ===============================

    if (category !== "") {
      // ELECTRONICS
      // Includes:
      // Mobiles
      // Laptops
      // Headphones
      // Earbuds
      // Electronics

      if (category.toLowerCase() === "electronics") {
        filter.category = {
          $in: [
            "Mobiles",
            "Laptops",
            "Headphones",
            "Earbuds",
            "Electronics",
          ],
        };
      }

      // OTHER CATEGORIES
      else {
        filter.category = {
          $regex: `^${category}$`,
          $options: "i",
        };
      }
    }

    // ===============================
    // GET PRODUCTS
    // ===============================

    const products = await Product.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json(products);
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ===============================
// Update Product
// ===============================
export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updated,
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ===============================
// Delete Product
// ===============================
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deleted,
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};