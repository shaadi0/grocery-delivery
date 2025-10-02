import User from "../models/User.js"



export const updateCart = async (req, res) => {
  try {
    // Get logged-in user
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // Merge existing cart with new cart from frontend
    user.cartItems = {
      ...user.cartItems,      // keep old items
      ...req.body.cartItems,   // add/update new items
    };

    await user.save(); // Save changes to database

    return res.status(200).json({ success: true, message: 'Cart updated', cartItems: user.cartItems });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get Cart Items
export const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('cartItems');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    return res.status(200).json({ success: true, cartItems: user.cartItems });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
