const express = require("express");
const Vendor = require("../models/Vendor");
const { sendRFP } = require("../utils/email");
const router = express.Router();

router.get("/", async (req, res) => {
  const vendors = await Vendor.find();
  res.json(vendors);
});

router.post("/", async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Send RFP to vendor
router.post("/send", async (req, res) => {
  try {
    await sendRFP(req.body.to, req.body.subject, req.body.text);
    res.json({ message: "RFP sent" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
