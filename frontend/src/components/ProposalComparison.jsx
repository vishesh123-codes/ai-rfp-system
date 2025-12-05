import React, { useState, useEffect } from "react";
import axios from "axios";

const ProposalComparison = () => {
  const [proposals, setProposals] = useState([]);
  const [evaluation, setEvaluation] = useState("");

  const fetchProposals = async () => {
    const res = await axios.get("http://localhost:5000/api/proposals");
    setProposals(res.data);
  };

  useEffect(() => { fetchProposals(); }, []);

  const evaluate = async () => {
    const res = await axios.post("http://localhost:5000/api/proposals/evaluate", { proposals });
    setEvaluation(res.data);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-green-600 mb-2">Proposal Comparison</h2>
      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700 mb-2" onClick={evaluate}>
        Evaluate Proposals
      </button>
      <ul>
        {proposals.map(p => (
          <li key={p._id}>
            {p.vendorId?.name}: {JSON.stringify(p.structuredData)}
          </li>
        ))}
      </ul>
      {evaluation && (
        <div className="mt-4 p-2 bg-green-100 rounded">
          <strong>AI Evaluation:</strong> {evaluation}
        </div>
      )}
    </div>
  );
};

export default ProposalComparison;
