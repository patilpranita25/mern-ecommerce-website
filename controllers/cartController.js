import Cart from '../models/Cart.js';

// Add item to Cart
export const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    // Validate request
    if (!userId || !productId) {
      return res.status(400).json({
        message: "userId and productId are required",
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Create a new cart
      cart = new Cart({
        userId,
        items: [
          {
            productId,
            quantity: 1,
          },
        ],
      });
    } else {
      // Find existing product
      const item = cart.items.find(
        (i) => i.productId.toString() === productId.toString()
      );

      if (item) {
        // Increase quantity
        item.quantity += 1;
      } else {
        // Add new product
        cart.items.push({
          productId,
          quantity: 1,
        });
      }
    }

    await cart.save();

    res.status(200).json({
      message: "Item added to cart successfully",
      cart,
    });

  } catch (error) {
    console.error("ADD TO CART ERROR:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

//Remove item from cart
export const removeItem = async (req, res) => {
    try{
        const { userId, productId } = req.body;

        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: 'cart not found' });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();
        res.json({
            message: 'Item removed from cart',
            cart
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}

//Update item quantity in cart

export const updateQuantity = async (req, res) => {
    try {
   const { userId, productId, quantity } = req.body;

   const cart = await Cart.findOne({ userId });
    if (!cart) {
            return res.status(404).json({ message: 'cart not found' });
        }
    const item = cart.items.find(
        i => i.productId.toString() === productId
    );

    if (!item) {
        return res.status(404).json({ message: 'Item not found in cart'});
    }

    item.quantity = quantity;

   await cart.save();
        res.json({
            message: 'Item quantity updated',
            cart
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}

//Get cart by user Id

// Get cart by user Id
export const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId }).populate('items.productId');

        // If no cart exists yet, return an empty cart object instead of null
        if (!cart) {
            return res.status(200).json({ userId, items: [] });
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};