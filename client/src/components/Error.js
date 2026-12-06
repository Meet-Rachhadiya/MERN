import React from "react";
import logo from "../images/error.jpg";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <>
      <div className="mt-4" style={{ textAlign: "center" }}>
        <img src={logo} alt="error-pic" style={{ height: "390px", width: "400px" }} />
        <br />
        <br />
        <Link to="/"> <button className="mt-1" style={{ height: "50px" }}>Go to home</button> </Link>
      </div>
    </>
  );
};

export default Error;

