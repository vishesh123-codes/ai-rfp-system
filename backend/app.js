const express = require("express");
const cors = require("cors");
const rfpRoutes = require("./routes/rfpRoutes");
const vendorRoutes = require("./routes/vendor");
const proposalRoutes = require("./routes/proposal");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/rfps", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/proposals", proposalRoutes);

app.get("/", (req, res) => res.send("AI RFP Backend Running"));

module.exports = app;
