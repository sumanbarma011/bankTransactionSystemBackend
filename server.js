const app = require("./src/app");
require("dotenv").config();
const port = process.env.PORT || 4000;
const connectToDB = require("./src/config/db");
connectToDB();
app.listen(port, () => {
  console.log(`SERVER IS RUNNING ON http://localhost:${port}`);
});
