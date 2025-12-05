import React from "react";
import RFPForm from "../components/RFPForm";
import VendorManager from "../components/VendorManager";
import ProposalComparison from "../components/ProposalComparison";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="p-4 bg-white rounded-lg shadow-md">
        <RFPForm />
      </div>
      <div className="p-4 bg-white rounded-lg shadow-md">
        <VendorManager />
      </div>
      <div className="col-span-1 md:col-span-2 p-4 bg-white rounded-lg shadow-md">
        <ProposalComparison />
      </div>
    </div>
  );
};

export default Dashboard;
