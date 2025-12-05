import RFP from "../models/rfpModel.js";

export const createRFP = async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ message: "Description required" });

    const newRFP = await RFP.create({ description });
    res.status(201).json(newRFP);
  } catch (err) {
    console.error("Error creating RFP:", err);
    res.status(500).json({ message: "Server error creating RFP" });
  }
};

export const getRFPs = async (req, res) => {
  try {
    const rfps = await RFP.find();
    res.status(200).json(rfps);
  } catch (err) {
    console.error("Error fetching RFPs:", err);
    res.status(500).json({ message: "Server error fetching RFPs" });
  }
};
