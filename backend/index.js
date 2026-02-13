const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const itemRoutes = require("./routes/items");
const adminRoutes = require("./routes/admin");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/items", itemRoutes);
app.use("/api/admin", adminRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Backend running on port " + PORT);
});
