import User from "../models/user.model.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { generateToken, generateTokenAdmin } from "../db/token.js";

const cookieOptions = (maxAge) => ({
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge
});

const clearOptions = { httpOnly: true, secure: true, sameSite: "none" };

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

const safeUser = (user) => {
    const obj = user.toObject ? user.toObject() : { ...user };
    delete obj.password;
    return obj;
};

export const register = async (req, res) => {
    try {
        const { name, password } = req.body;
        const email = req.body.email?.trim().toLowerCase();

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashPassword });

        const token = await generateToken(user._id);
        res.cookie("token", token, cookieOptions(SEVEN_DAYS));

        return res.status(201).json({ message: "User registered successfully", user: safeUser(user), token });
    } catch (error) {
        console.error("Error in register controller:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const login = async (req, res) => {
    try {
        const { password } = req.body;
        const email = req.body.email?.trim().toLowerCase();
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const token = await generateToken(user._id);
        res.cookie("token", token, cookieOptions(SEVEN_DAYS));
        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie("token", clearOptions);
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

// Verifies a Firebase ID token with Google (needs FIREBASE_API_KEY on the backend).
const verifyFirebaseIdToken = async (idToken) => {
    const apiKey = process.env.FIREBASE_API_KEY;
    if (!apiKey || !idToken) return null;
    const resp = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken })
        }
    );
    if (!resp.ok) return null;
    const data = await resp.json();
    const info = data.users?.[0];
    return info?.email ? { email: info.email.toLowerCase(), name: info.displayName } : null;
};

export const googleLogin = async (req, res) => {
    try {
        const { name, idToken } = req.body;
        let email = req.body.email?.trim().toLowerCase();

        if (process.env.FIREBASE_API_KEY) {
            const verified = await verifyFirebaseIdToken(idToken);
            if (!verified) {
                return res.status(401).json({ message: "Google sign-in could not be verified" });
            }
            email = verified.email;
        }

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        let user = await User.findOne({ email });
        if (!user) {
            // Google users don't have a password; store a random one.
            user = await User.create({
                name: name || email.split("@")[0],
                email,
                password: await bcrypt.hash(crypto.randomBytes(24).toString("hex"), 10)
            });
        }
        const token = await generateToken(user._id);
        res.cookie("token", token, cookieOptions(SEVEN_DAYS));
        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.log("Google login error:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (
            process.env.ADMIN_EMAIL &&
            email === process.env.ADMIN_EMAIL &&
            password === process.env.ADMIN_PASSWORD
        ) {
            const token = await generateTokenAdmin(email);
            res.cookie("token", token, cookieOptions(24 * 60 * 60 * 1000));
            return res.status(200).json({ token });
        }
        return res.status(400).json({ message: "Invalid Credentials" });
    } catch (err) {
        console.log("Admin Login Error", err);
        return res.status(500).json({ message: "Server Error" });
    }
};
