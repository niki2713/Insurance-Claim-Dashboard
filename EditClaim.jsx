import React, { useState } from "react";
import ClaimForm from "../components/ClaimForm";

const AddClaim = () => {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    status: "Pending",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Claim Added (Demo Only)");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Claim</h2>
      <ClaimForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default AddClaim;