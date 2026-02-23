const mongoose = require("mongoose");

function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Database is connected successfully");
    })
    .catch((err) => {
      console.log(`Error connected to db `, err);
      process.exit(1);
    });
}
module.exports = connectToDB;
