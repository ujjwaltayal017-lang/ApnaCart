import "dotenv/config";

import express from "express";
import connectDB from "./db/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
app.set("trust proxy", 1);

const PORT = process.env.PORT || 8000;

const allowedOrigins = [
  "https://apnacart-frontend.onrender.com",
  "https://apnacart-admin.onrender.com",
  "http://localhost:5173",
  "http://localhost:5174",
  // extra origins, comma separated, e.g. CLIENT_URLS=https://a.com,https://b.com
  ...(process.env.CLIENT_URLS || "").split(",").map((u) => u.trim().replace(/\/$/, "")).filter(Boolean),
];

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: (origin, cb) => {
      // allow non-browser tools (no Origin header) and whitelisted sites
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);

// Error handler (multer errors, CORS errors, etc.)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(err.status || 400).json({ success: false, message: err.message || "Something went wrong" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
