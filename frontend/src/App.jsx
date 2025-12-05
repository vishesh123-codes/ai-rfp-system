import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [rfpText, setRfpText] = useState("");
  const [rfps, setRfps] = useState([]);

  // Fetch all RFPs from backend
  const fetchRFPs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/rfps");
      setRfps(res.data);
    } catch (err) {
      console.error("Error fetching RFPs:", err);
      alert("Failed to fetch RFPs. Make sure backend is running!");
    }
  };

  useEffect(() => {
    fetchRFPs();
  }, []);

  // Create new RFP
  const createRFP = async () => {
    if (!rfpText.trim()) return alert("Enter RFP description!");
    try {
      const res = await axios.post("http://localhost:5000/rfps", { description: rfpText });
      setRfps([...rfps, res.data]);
      setRfpText("");
    } catch (err) {
      console.error("Error creating RFP:", err);
      alert("Failed to create RFP. Check backend console.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 p-8">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-700">
          AI-Powered RFP System
        </h1>

        <textarea
          className="w-full p-3 border-2 border-purple-300 rounded mb-4 focus:outline-none focus:border-purple-500"
          rows="4"
          placeholder="Enter RFP description..."
          value={rfpText}
          onChange={(e) => setRfpText(e.target.value)}
        />

        <button
          onClick={createRFP}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded mb-6 transition duration-300"
        >
          Create RFP
        </button>

        <h2 className="text-2xl font-semibold mb-3 text-purple-600">RFP List</h2>

        {rfps.length === 0 ? (
          <p className="text-gray-600">No RFPs yet</p>
        ) : (
          <ul className="list-disc pl-5">
            {rfps.map((rfp) => (
              <li key={rfp._id} className="mb-2 text-gray-800">
                {rfp.description}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
