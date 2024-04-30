import React, { useState } from "react";
import "../styles/Registerlogin.css";
import Register from "../Components/Register";
import Login from "../Components/Login";
import { Navigate } from "react-router-dom";
import { isLogin,GetRole,isactivate } from "../utils";

const Registerlogin = () => {
  const [show, setShow] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(isLogin());
  if (isAuthenticated) {
    let role = GetRole()
    let active  = isactivate();
    if(active === "true"){
    if(role==="administrateur")
    return <Navigate to={"/admin/dashboard"} />;
    else if (role ==="laboratoire")
    return <Navigate to={"/laboratoire/doctore"} />;
    else if (role ==="laboratoire")
    return <Navigate to={"/laboratoire/patient"} />;
    else
    return <Navigate to={"/other/pages"} />;
    }
    else {
      return <Navigate to={"/profile"} />;
    }

}
  return (
    <div className="Registerlogin">
      <div className="registerLgin-Content">
        <div className={!show ? "imageanime1" : "imageanime"}>
          <img
            src="assets/login-register.jpg"
            alt=""
          />
        </div>
        <div className="registerLgincontainer">
          <Login setShow={setShow} show={show} />
        </div>
        <div className="registerLgincontainer">
          <Register setShow={setShow} show={show} />
        </div>
      </div>
    </div>
  );
};

export default Registerlogin;
