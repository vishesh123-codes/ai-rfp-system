import React, { useState, useEffect } from "react";
import axios from "axios";

const VendorManager = () => {
  const [vendors, setVendors] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchVendors = async () => {
    const res = await axios.get("http://localhost:5000/api/vendors");
    setVendors(res.data);
  };

  useEffect(() => { fetchVendors(); }, []);

  const addVendor = async () => {
    const res = await axios.post("http://localhost:5000/api/vendors", { name, email });
    setVendors([...vendors, res.data]);
    setName(""); setEmail("");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-pink-600 mb-2">Manage Vendors</h2>
      <input
        className="border p-1 mr-2 rounded"
        placeholder="Name"
        value={name} onChange={e => setName(e.target.value)}
      />
      <input
        className="border p-1 mr-2 rounded"
        placeholder="Email"
        value={email} onChange={e => setEmail(e.target.value)}
      />
      <button className="bg-pink-500 text-white px-2 py-1 rounded hover:bg-pink-700" onClick={addVendor}>
        Add Vendor
      </button>

      <ul className="mt-4">
        {vendors.map(v => <li key={v._id}>{v.name} - {v.email}</li>)}
      </ul>
    </div>
  );
};

export default VendorManager;
