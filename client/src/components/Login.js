import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../App";

const Login = () => {
  const { state, dispatch } = useContext(UserContext);

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    const res = await fetch("/sign-in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });
    console.log("Res-->", res.body);
    const data = await res.json();
    if (res.status === 400 || !data) {
      window.alert("Invalid Details..!");
    } else {
      dispatch({type: "LOGIN", payload: true})
      console.log("Dispatch of about-->", dispatch);
      window.alert("User Login Successful..! ");
      navigate("/");
    }
  };

  return (
    <>
      <div className="container" style={{ height: "350px" }}>
        <h2>Login</h2>
        <form action="POST">
          <div className="form-group">
            <label htmlFor="email">
              <i className="zmdi zmdi-email"></i>
            </label>
            <input
              type="text"
              name="email"
              autoComplete="off"
              id="email"
              placeholder="your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">
              <i className="zmdi zmdi-lock"></i>
            </label>
            <input
              type="password"
              name="password"
              autoComplete="off"
              id="password"
              placeholder="your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="form-group form-button">
            <button onClick={loginUser}>Login</button>
          </div>
        </form>
        <Link to="/sign-up">Create Account</Link>
      </div>
    </>
  );
};

export default Login;
