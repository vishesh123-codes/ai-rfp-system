const express = require("express");
const Proposal = require("../models/Proposal");
const { evaluateProposals } = require("../utils/ai");
const router = express.Router();

router.get("/", async (req, res) => {
  const proposals = await Proposal.find().populate("vendorId");
  res.json(proposals);
});

router.get("/byRFP", async (req, res) => {
  const proposals = await Proposal.find({ rfpId: req.query.rfpId }).populate("vendorId");
  res.json(proposals);
});

router.post("/evaluate", async (req, res) => {
  const result = await evaluateProposals(req.body.proposals);
  res.json(result);
});

module.exports = router;
