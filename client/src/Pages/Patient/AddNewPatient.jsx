import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"


    
    const AddNewPatient = () => {
    
    
        const [firstName, setFirstName] = useState("");
        const [lastName, setLastName] = useState("");
        const [email, setEmail] = useState("");
        const [phone, setPhone] = useState("");
        const [dob, setDob] = useState("");
        const [gender, setGender] = useState("");
        const [password, setPassword] = useState("");
        const [adresse, setAdresse] = useState("");
    
    
    
      
    
    
        const handleAddNewDoctor = async (e) => {
            e.preventDefault();
            try {
                let obj={
                "nom":firstName,
                "prenom":lastName,
                "email":email,
                "num_tel":phone,
                "password":password,
                "date_naissaince":dob,
                "adresse":adresse,
                "sexe":gender,
                "role":"patient"
                }
    
                await axios
                    .post(`${urlBakend}/user/register`, obj)
                    .then((res) => {
                        toast.success("user add with success");
                        setFirstName("");
                        setLastName("");
                        setEmail("");
                        setPhone("");
                        setDob("");
                        setGender("");
                        setPassword("");
                        setAdresse("");
                    });
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
    
    
        return (
            <dev className="page">
                <section className="container add-doctor-form">
                    <h1 className="form-title">REGISTER A NEW Patient</h1>
                    <form onSubmit={handleAddNewDoctor}>
                        <div className="first-wrapper">
    
                            <div className="inputs">
                                <div class="form-group">
                                <label>Nom</label>
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="form-control"
                                />
                                </div>
                                <div class="form-group">
                                <label>Prenom</label>
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="form-control"
                                />
                                  </div>
                                  <div class="form-group">
                                  <label>Email</label>
                                <input
                                    type="text"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="form-control"
                                />
                                 </div>
                                 <div class="form-group">
                                  <label>Mobile Number</label>
                                <input
                                    type="number"
                                    placeholder="Mobile Number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="form-control"
                                />
                                </div>
                                <div class="form-group">
                                  <label>Date of Birth</label>
                                <input
                                    type={"date"}
                                    placeholder="Date of Birth"
                                    value={dob}
                                    onChange={(e) => setDob(e.target.value)}
                                    className="form-control"
                                />
                                    </div>
                                    <div class="form-group">
                                    <label>Select Gender</label>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="form-control"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                                </div>
                                <div class="form-group">
                                    <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="form-control"
                                />
                                </div>
                                <div class="form-group">
                                <label>Adresse</label>
                                
                                <input
                                     type="text"
                                     placeholder="adresse"
                                    onChange={(e) => {
                                        setAdresse(e.target.value)
                                    }}
                                    value={adresse}
                                    className="form-control"
                                >
                                   
                                  
                                </input>
                                </div>
                                <button type="submit" className="submit-btn">
                                    Register New doctore
                                </button>
                            </div>
                        </div>
                    </form>
                </section>
            </dev>
        );
    };
    
    export default AddNewPatient;

   