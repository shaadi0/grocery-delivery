import jwt from 'jsonwebtoken';

const authSeller = (req, res, next) => {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
        return res.status(401).json({ success: false, message: 'Not Authorized' });
    }

    try {
        const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

        if (decoded.email !== process.env.SELLER_EMAIL) {
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }

        req.seller = decoded; // optional: you can access email in req.seller.email
        next(); // ✅ allow request to continue
    } catch (error) {
        return res.status(401).json({ success: false, message: error.message });
    }
};

export default authSeller;
