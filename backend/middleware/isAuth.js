import jwt from "jsonwebtoken";

export const getToken = (req) => {
    const header = req.headers?.authorization;
    if (header && header.startsWith("Bearer ")) return header.slice(7);
    return req.cookies?.token;
};

const isAuth = async (req, res, next) => {
    try {
        const token = getToken(req);
        if (!token) {
            return res.status(401).json({ message: "User does not have valid Token" });
        }
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!verifyToken || !verifyToken.userId) {
            return res.status(401).json({ message: "User does not have Valid Token" });
        }
        req.userId = verifyToken.userId;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};

export default isAuth;
