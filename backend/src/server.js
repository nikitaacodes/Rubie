const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/database");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());


// Routes
app.use("/api/vault", require("./routes/vaultRoutes"));
