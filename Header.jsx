import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav style={{ padding: "15px", background: "#1976d2" }}>
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>Claim List</Link>
      <Link to="/add-claim" style={{ color: "white" }}>Add Claim</Link>
    </nav>
  );
};

export default Header;