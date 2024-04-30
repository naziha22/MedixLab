import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"

const DeleteDoctor = () => {
    const [doctorId, setDoctorId] = useState("");

    const handleDeleteDoctor = async (e) => {
        e.preventDefault();
        try {
            await axios
                .delete(`${urlBakend}/user/delete/${doctorId}`)
                .then((res) => {
                    toast.success("Doctor Deleted with success");
                    setDoctorId("");
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <dev className="page">
            <section className="container remove-doctor-form">
                <h1 className="form-title">REMOVE A DOCTOR</h1>
                <form onSubmit={handleDeleteDoctor}>
                    <div className="first-wrapper">
                        <div className="inputs">
                            <div className="form-group">
                                <label>Doctor ID</label>
                                <input
                                    type="text"
                                    placeholder="Doctor ID"
                                    value={doctorId}
                                    onChange={(e) => setDoctorId(e.target.value)}
                                    className="form-control"
                                />
                            </div>
                            <button type="submit" className="submit-btn">
                                Supprimer Doctor
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        </dev>
    );
};

export default DeleteDoctor;