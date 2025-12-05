import React, { useState } from "react";
import axios from "axios";

const RFPForm = () => {
  const [description, setDescription] = useState("");
  const [rfp, setRfp] = useState(null);

  const createRFP = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/rfps", { description });
      setRfp(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-purple-700 mb-2">Create RFP</h2>
      <textarea
        className="w-full border rounded p-2 mb-2"
        rows={5}
        placeholder="Enter RFP description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-700"
        onClick={createRFP}
      >
        Create RFP
      </button>

      {rfp && (
        <pre className="mt-4 p-2 bg-gray-100 rounded">
          {JSON.stringify(rfp, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default RFPForm;
