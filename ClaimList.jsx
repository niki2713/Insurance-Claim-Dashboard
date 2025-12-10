import React, { useState } from "react";
import ClaimForm from "../components/ClaimForm";

const ClaimList = () => {
  const [claims] = useState([
    { name: "Nikita", amount: 5000, status: "Pending" },
    { name: "Rohit", amount: 8000, status: "Approved" }
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Claim List</h2>
      <ClaimTable claims={claims}/>
    </div>
  );
};

export default ClaimList;