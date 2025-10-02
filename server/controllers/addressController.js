import Address from "../models/Address.js";

// Add Address
export const addAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const { address } = req.body;

    const newAddress = new Address({
      ...address,
      userId,
    });

    await newAddress.save();

    res.status(201).json({ success: true, message: 'Address added successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get Address
export const getAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const addresses = await Address.find({ userId });

    res.status(200).json({ success: true, addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
