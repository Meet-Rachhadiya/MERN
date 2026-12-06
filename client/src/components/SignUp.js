import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "", 
    phone: ""
  })
  let name, value;
  const handleInput = (e) => {
    name = e.target.name;
    value = e.target.value;

    setUser({...user, [name]:value})
  }

// now we have to send data to the /register path in the backend on click of button
  const postData = async (e) => {
    e.preventDefault();

    const { name, email, password, phone } = user;
    const res = await fetch("/register", {
      method: "POST", 
      headers: {
        "Content-Type": "application/json"
      }, 
      body: JSON.stringify({
        name:name, email:email, password:password, phone:phone
      })
    })
    const data = await res.json();
    if(res.status===422 || !data){
      window.alert("Invalid Registration");
    }else{
      window.alert("Registration Successful..!")
      navigate("/login", { replace: true })
    }
  }

  return (
    <>
      <div className="container">
        <h2>Sign Up</h2>
        <form method="POST">
               <div className="form-group">
                 <label htmlFor="name">
                   <i className="zmdi zmdi-account"></i>
                 </label>
                 <input type="text" name="name" autoComplete="off" id="name" placeholder="your name" value={user.name} onChange={handleInput} />
               </div>
               <div className="form-group">
                 <label htmlFor="email">
                   <i className="zmdi zmdi-email"></i>
                 </label>
                 <input type="text" name="email" autoComplete="off" id="email" placeholder="your email" value={user.email} onChange={handleInput} />
               </div>
               <div className="form-group">
                 <label htmlFor="password">
                   <i className="zmdi zmdi-lock"></i>
                 </label>
                 <input type="password" name="password" autoComplete="off" id="password" placeholder="your password" value={user.password} onChange={handleInput} />
               </div>
               <div className="form-group">
                 <label htmlFor="phone">
                   <i className="zmdi zmdi-phone"></i>
                 </label>
                 <input type="text" name="phone" autoComplete="off" id="phone" placeholder="your phone" value={user.phone} onChange={handleInput} />
               </div>
               <div className="form-group form-button">
                 <button onClick={postData}>Register</button>
               </div>
             </form>
             <Link to="/login">Already have account?Login</Link>
      </div>
    </>
  );
};

export default SignUp;
