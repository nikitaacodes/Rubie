const express = require("express");
const connectDB = require("./config/database");

const app = express();
const cors = require("cors");

app.use(express.json);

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
