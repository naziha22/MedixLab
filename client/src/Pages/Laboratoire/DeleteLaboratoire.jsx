import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"

const DeleteLaboratoire = () => {
    const [laboratoireId, setLaboratoireId] = useState("");

    const handleDeleteLaboratoire = async (e) => {
        e.preventDefault();
        try {
            await axios
                .delete(`${urlBakend}/laboratoire/delete/${laboratoireId}`)
                .then((res) => {
                    toast.success("Laboratoire Deleted with success");
                    setLaboratoireId("");
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <dev className="page">
            <section className="container remove-laboratoire-form">
                <h1 className="form-title">REMOVE A LABORATOIRE</h1>
                <form onSubmit={handleDeleteLaboratoire}>
                    <div className="first-wrapper">
                        <div className="inputs">
                            <div className="form-group">
                                <label>Laboratoire ID</label>
                                <input
                                    type="text"
                                    placeholder="Laboratoire ID"
                                    value={laboratoireId}
                                    onChange={(e) => setLaboratoireId(e.target.value)}
                                    className="form-control"
                                />
                            </div>
                            <button type="submit" className="submit-btn">
                                Supprimer Laboratoire
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        </dev>
    );
};

export default DeleteLaboratoire;