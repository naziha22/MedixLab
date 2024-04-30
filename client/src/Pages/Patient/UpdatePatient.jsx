import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt";

const UpdatePatient = () => {
    const [patientId, setPatientId] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [password, setPassword] = useState("");
    const [adresse, setAdresse] = useState("");
    const [foundPatient, setFoundPatient] = useState(false);

    const handleGetPatient = async () => {
        try {
            const response = await axios.get(`${urlBakend}/user/getbyid/${patientId}`);
            const patientData = response.data;
            setFirstName(patientData.nom || "");
            setLastName(patientData.prenom || "");
            setEmail(patientData.email || "");
            setPhone(patientData.num_tel || "");
            setDob(patientData.date_naissaince || "");
            setGender(patientData.sexe || "");
            setPassword(patientData.password || "");
            setAdresse(patientData.adresse || "");
            setFoundPatient(true);
        } catch (error) {
            toast.error(error.response.data.message);
            setFoundPatient(false);
        }
    };

    const handleUpdatePatient = async (e) => {
        e.preventDefault();
        try {
            let obj = {
                "nom": firstName,
                "prenom": lastName,
                "email": email,
                "num_tel": phone,
                "password": password,
                "date_naissaince": dob,
                "adresse": adresse,
                "sexe": gender,
                "role": "patient"
            }

            await axios
                .put(`${urlBakend}/user/update/${patientId}`, obj)
                .then((res) => {
                    toast.success("Patient modified with success");
                    setPatientId("");
                    setFirstName("");
                    setLastName("");
                    setEmail("");
                    setPhone("");
                    setDob("");
                    setGender("");
                    setPassword("");
                    setAdresse("");
                    setFoundPatient(false);
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <div className="page">
            <section className="container modify-patient-form">
                <h1 className="form-title">MODIFIER COMPTE PATIENT</h1>
                <div className="form-group">
                    <label>Patient ID</label>
                    <input
                        type="text"
                        placeholder="Patient ID"
                        value={patientId}
                        onChange={(e) => setPatientId(e.target.value)}
                        className="form-control"
                    />
                    <button type="button" className="submit-btn" onClick={handleGetPatient}>
                        Find Patient
                    </button>
                </div>
                {foundPatient && (
                    <form onSubmit={handleUpdatePatient}>
                        <div className="first-wrapper">
                            <div className="inputs">
                                <div className="form-group">
                                    <label>Nom</label>
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Prenom</label>
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="text"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Mobile Number</label>
                                    <input
                                        type="number"
                                        placeholder="Mobile Number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        placeholder="Date of Birth"
                                        value={dob}
                                        onChange={(e) => setDob(e.target.value)}
                                        className="form-control"
                                    />
                                </div>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="form-control"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="form-control"
                                />
                                <input
                                    type="text"
                                    placeholder="Address"
                                    value={adresse}
                                    onChange={(e) => setAdresse(e.target.value)}
                                    className="form-control"
                                />
                                <button type="submit" className="submit-btn">
                                    Modify Patient
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </section>
        </div>
    );
};

export default UpdatePatient;