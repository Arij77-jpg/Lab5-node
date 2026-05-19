import express from "express";
import Database from "./src/config/database.js";
import eventRoutes from "./src/routes/eventRoutes.js"; // assume routes exist from LAB 4
import userRoutes from "./src/routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/events", eventRoutes);
app.use("/api/users", userRoutes);

// Connect to database BEFORE starting server
await Database.connect();

app.listen(PORT, () => {
  console.log(`🚀 Professional REST API (with MongoDB) running on http://localhost:${PORT}`);
  console.log(`📦 Database: MongoDB (Mongoose)`);
});