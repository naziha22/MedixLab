import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userRegister } from "../redux/userSlice/userSlice";
import "../styles/Register.css";

const Register = ({ show, setShow }) => {
  const [register, setRegister] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    num_tel: "",
    date_naissaince: "",
    sexe: "man", // Added sex field
    adresse: "",
  });

  const [passwordError, setPasswordError] = useState("");
  const [lastnameError, setLastnameError] = useState("");
  const [firstnameError, setFirstnameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [numTelError, setNumTelError] = useState("");
  const [dateNaissanceError, setDateNaissanceError] = useState("");
  const [sexeError, setSexeError] = useState("");
  const [adresseError, setAdresseError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = async () => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!emailRegex.test(register.email)) {
      setEmailError("Email is incorrect.");
      return;
    } else {
      setEmailError("");
    }
    if (
      register.prenom &&
      register.nom &&
      register.email &&
      emailRegex.test(register.email) &&
      register.password.length >= 6 &&
      register.num_tel &&
      register.date_naissaince &&
      register.adresse
    )
    try {
      await dispatch(userRegister(register));
      navigate("/profile");
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setEmailError("Email already exists");
      } else {
        setEmailError("Registration failed. Please try again later.");
      }
    }
  };
  
  const handleSexChange = (e) => {
    setRegister({
      ...register,
      sexe: e.target.value,
    });
  };

  return (
<div className="registerLogin_box">
  <form onSubmit={(e) => e.preventDefault()}>
    <h1>Create an account</h1>
    <label>
      FirstName: {register.prenom.length === 0 && <label style={{ color: "red" }}>FirstName is required</label> }

    </label>
    <input
      type="text"
      placeholder="First Name"
      onChange={(e) =>
        setRegister({
          ...register,
          prenom: e.target.value,
        })
      }
    />
    <label>
      LastName: {register.nom.length === 0 && <label style={{ color: "red" }}>LastName is required</label> }

    </label>
    <input
      type="text"
      placeholder="Last Name"
      onChange={(e) =>
        setRegister({
          ...register,
          nom: e.target.value,
        })
      }
    />
    <label>
      Email:  {register.email.length === 0 && <label style={{ color: "red" }}>Email is required</label> }

    </label>
    <input
      type="email"
      placeholder="Email"
      onChange={(e) =>
        setRegister({
          ...register,
          email: e.target.value,
        })
      }
    />
    <label>
      Password: <label style={{ color: "red" }}>{passwordError}</label>
    </label>
    <input
      type="password"
      placeholder="Password"
      onChange={(e) =>
        setRegister({
          ...register,
          password: e.target.value,
        })
      }
    />
    <label>Sex:</label>
    <div className="sex">
      <label className="sex-type">
        Man
        <input
          defaultChecked
          type="radio"
          name="sex"
          value="man"
          checked={register.sexe === "man"}
          onChange={handleSexChange}
          className="sex-type-input"
        />
      </label>
      <label className="sex-type">
        Woman
        <input
          type="radio"
          name="sex"
          value="woman"
          checked={register.sexe === "woman"}
          onChange={handleSexChange}
          className="sex-type-input"
        />
      </label>
    </div>
    <label>
      Phone Number: {register.num_tel.length === 0 && <label style={{ color: "red" }}> Phone Number is required</label> }

    </label>
    <input
      type="number"
      placeholder="Phone Number"
      onChange={(e) =>
        setRegister({
          ...register,
          num_tel: e.target.value,
        })
      }
    />
    <label>
      Date of Birth: 
      {register.date_naissaince.length === 0 && <label style={{ color: "red" }}> Birthday Date is required</label> }

    </label>
    <input
      type="date"
      onChange={(e) =>
        setRegister({
          ...register,
          date_naissaince: e.target.value,
        })
      }
    />
    <label>
      Address: <label ></label>
     {register.adresse.length === 0 && <label style={{ color: "red" }}>address is required</label> }
    </label>
    <input
      type="text"
      placeholder="Address"
      onChange={(e) =>
        setRegister({
          ...register,
          adresse: e.target.value,
        })
      }
    />
    <button className="submit" onClick={handleRegister}>
      Register
    </button>

    <h5>
      You already have an account{" "}
      <span style={{ color: "#f39a36" }} onClick={() => setShow(!show)}>
        Sign in
      </span>
    </h5>
  </form>
</div>

  
  );
};

export default Register;
