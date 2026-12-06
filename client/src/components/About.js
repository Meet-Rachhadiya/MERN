import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

const About = () => {
  const [userData, setUserData] = useState({});
  const { state, dispatch } = useContext(UserContext);
  const navigate = useNavigate();
  const callAboutPage = async () => {
    try {
      const res = await fetch("/about", {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        credentials: "include", // use when working with cookies...!
      });
      dispatch({ type: "LOGIN", payload: true });
      const data = await res.json();
      setUserData(data);

      if (!res.status === 200) {
        const error = new Error(res.error);
        throw error;
      }
    } catch (error) {
      console.log("About ka error--->", error);
      navigate("/login");
    }
  };

  useEffect(() => {
    callAboutPage();
  }, []);
  return (
    <>
      <div className="container" style={{ height: "350px", width: "auto" }}>
        <form method="GET">
          <h1>User details</h1>
          <div className="row" style={{ marginTop: "30px" }}>
            <div className="col-md-6">
              <label htmlFor="user_id">User ID:</label>
            </div>
            <div className="col-md-6" id="user_id" style={{ color: "skyblue" }}>
              {userData._id}
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="user_name">Name:</label>
            </div>
            <div
              className="col-md-6"
              id="user_name"
              style={{ color: "skyblue" }}
            >
              {userData.name}
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="user_email">Email: </label>
            </div>
            <div
              className="col-md-6"
              id="user_email"
              style={{ color: "skyblue" }}
            >
              {userData.email}
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="user_password">Password:</label>
            </div>
            <div
              className="col-md-6"
              id="user_password"
              style={{ color: "skyblue" }}
            >
              {userData.password}
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="user_password">Phone:</label>
            </div>
            <div
              className="col-md-6"
              id="user_password"
              style={{ color: "skyblue" }}
            >
              {userData.phone}
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default About;
