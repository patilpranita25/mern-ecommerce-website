import Address from "../models/address.js";

// SAVE NEW ADDRESS
export const saveAddress = async (req, res) => {
  try {
    const {
      userId,
      fullName,
      phone,
      addressLine,
      city,
      state,
      pincode,
    } = req.body;

    // Validate required fields
    if (
      !userId ||
      !fullName ||
      !phone ||
      !addressLine ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        message: "Please fill all address fields",
      });
    }

    const address = await Address.create({
      userId,
      fullName,
      phone,
      addressLine,
      city,
      state,
      pincode,
    });

    res.status(201).json({
      message: "Address saved successfully",
      address,
    });

  } catch (error) {
    console.error("SAVE ADDRESS ERROR:", error);

    res.status(500).json({
      message: "Error saving address",
      error: error.message,
    });
  }
};


// GET ALL SAVED ADDRESSES OF A USER
export const getAddresses = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    const addresses = await Address.find({ userId }).sort({
      createdAt: -1,
    });

    res.status(200).json(addresses);

  } catch (error) {
    console.error("GET ADDRESS ERROR:", error);

    res.status(500).json({
      message: "Error fetching addresses",
      error: error.message,
    });
  }
};