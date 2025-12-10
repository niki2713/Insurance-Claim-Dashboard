import React from "react";
import { Link } from "react-router-dom";

const ClaimTable = ({ claims }) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>Policy Holder</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {claims.map((c, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{c.name}</td>
            <td>{c.amount}</td>
            <td>{c.status}</td>
            <td>
              <Link to={'/edit-claim/${index}'}>Edit</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClaimTable;