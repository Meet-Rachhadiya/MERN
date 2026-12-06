import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

const Logout = () => {
  const { state, dispatch } = useContext(UserContext);
  const navigate = useNavigate();

  const userLogOut = () => {
    fetch("/logout", {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "include",
    })
      .then((res) => {
        dispatch({type: "LOGIN", payload: false})
        console.log("Logout ka response-->", res);
        navigate("/login");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    userLogOut();
  }, []);
};

export default Logout;
