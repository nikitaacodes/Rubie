const express = require("express");
const connectDB = require("./config/database");

const app = express();
const cors = require("cors");

require("dotenv").config();
app.use(express.json);
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

//Database
connectDB()
  .then(() => {
    console.log("database connection esatablished");
    app.listen(7777, () => {
      console.log("server is running");
    });
  })
  .catch((err) => {
    console.error("db connot be connected");
  });
