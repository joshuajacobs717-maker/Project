import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Employee routes
app.use("/employees", employeeRoutes);

// Root endpoint
app.get("/", (req, res) => res.send("API is running"));

const PORT = 1111;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
