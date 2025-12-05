const mongoose = require("mongoose");

const ProposalSchema = new mongoose.Schema({
  rfpId: { type: mongoose.Schema.Types.ObjectId, ref: "RFP" },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  structuredData: Object,
});

module.exports = mongoose.model("Proposal", ProposalSchema);

