import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"

const DeleteAnalyse = () => {
    const [analyseId, setAnalyseId] = useState("");

    const handleDeleteAnalyse = async (e) => {
        e.preventDefault();
        try {
            await axios
                .delete(`${urlBakend}/analyse/delete/${analyseId}`)
                .then((res) => {
                    toast.success("Analyse Deleted with success");
                    setAnalyseId("");
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <dev className="page">
            <section className="container remove-analyse-form">
                <h1 className="form-title"> Supprimer un patient</h1>
                <form onSubmit={handleDeleteAnalyse}>
                    <div className="first-wrapper">
                        <div className="inputs">
                            <div className="form-group">
                                <label>Analyse ID</label>
                                <input
                                    type="text"
                                    placeholder="Analyse Nom"
                                    value={analyseId}
                                    onChange={(e) => setAnalyseId(e.target.value)}
                                    className="form-control"
                                />
                            </div>
                            <button type="submit" className="submit-btn">
                                Supprimer Analyse
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        </dev>
    );
};

export default DeleteAnalyse;