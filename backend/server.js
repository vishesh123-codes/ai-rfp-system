import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Routes import
import rfpRoutes from "./routes/rfpRoutes.js";
// (agar aap future me vendor/proposal routes bhi add karna chaho to yaha import kar sakte ho)

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // frontend requests allow karne ke liye
app.use(express.json()); // JSON body parsing

// Routes
app.use("/rfps", rfpRoutes);
// app.use("/vendors", vendorRoutes); // future
// app.use("/proposals", proposalRoutes); // future

// MongoDB Connection
const MONGO_URL = "mongodb://127.0.0.1:27017/ai-rfp-system"; // local MongoDB
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
