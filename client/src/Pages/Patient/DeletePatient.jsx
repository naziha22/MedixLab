import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"

const DeletePatient = () => {
    const [patientId, setPatientId] = useState("");

    const handleDeletePatient = async (e) => {
        e.preventDefault();
        try {
            await axios
                .delete(`${urlBakend}/user/delete/${patientId}`)
                .then((res) => {
                    toast.success("Patient Deleted with success");
                    setPatientId("");
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <dev className="page">
            <section className="container remove-patient-form">
                <h1 className="form-title">REMOVE A PATIENT</h1>
                <form onSubmit={handleDeletePatient}>
                    <div className="first-wrapper">
                        <div className="inputs">
                            <div className="form-group">
                                <label>Patient ID</label>
                                <input
                                    type="text"
                                    placeholder="Patient ID"
                                    value={patientId}
                                    onChange={(e) => setPatientId(e.target.value)}
                                    className="form-control"
                                />
                            </div>
                            <button type="submit" className="submit-btn">
                                Supprimer Patient
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        </dev>
    );
};

export default DeletePatient;