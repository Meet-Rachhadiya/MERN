import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

const Home = () => {
  const [userName, setUserName] = useState();
  const { state, dispatch } = useContext(UserContext);

  const navigate = useNavigate();
  const userHomePage = async () => {
    try {
      const res = await fetch("/getData", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      dispatch({ type: "LOGIN", payload: true });
      const data = await res.json();
      setUserName(data.name);
    } catch (error) {
      console.log("About ka error--->", error);
      navigate("/login");
    }
  };

  useEffect(() => {
    userHomePage();
  }, []);
  return (
    <div>
      <div className="home">
        <div className="home-div h-100 d-flex flex-column justify-content-center align-items-center">
          <div className="d-flex justify-content-center">
            <p
              className="fs-3"
              style={{ letterSpacing: "0.5em", color: "skyblue" }}
            >
              WELCOME
            </p>
          </div>
          <h1 className="mt-3" style={{ fontWeight: "900" }}>
            {`Welcome ${userName}. Happy To See You.`}
          </h1>
          <h2 className="mt-4">MERN Project</h2>
        </div>
      </div>
    </div>
  );
};

export default Home;
