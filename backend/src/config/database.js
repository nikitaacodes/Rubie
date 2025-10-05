const mongoose = require("mongoose");
const connectDB = async () => {
  await mongoose.connect(process.env.DB_CONNECTION_STRING_URL);
};
module.exports = connectDB;
