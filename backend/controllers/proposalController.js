import Proposal from "../models/Proposal.js";

// Create new Proposal
export const createProposal = async (req, res) => {
  try {
    const newProposal = new Proposal(req.body);
    const savedProposal = await newProposal.save();
    res.status(201).json(savedProposal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all Proposals
export const getProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find();
    res.status(200).json(proposals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
