import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.route.ts";
import productRoutes from "./routes/product.route.ts";
import cartRoutes from "./routes/cart.route.ts";
import userRoutes from "./routes/user.route.ts";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
  res.send("Fashion Boutique API running...");
});

export default app;
