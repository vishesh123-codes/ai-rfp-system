import mongoose from "mongoose";

const rfpSchema = new mongoose.Schema({
  description: { type: String, required: true },
}, { timestamps: true });

const RFP = mongoose.model("RFP", rfpSchema);
export default RFP;
