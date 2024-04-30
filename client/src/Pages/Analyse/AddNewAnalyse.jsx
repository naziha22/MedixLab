import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt"


    
    const AddNewAnalyse = () => {
    
    
        const [nomAnalyse, setNomAnalyse] = useState("");
        const [typeAnalyse, setTypeAnalyse] = useState("");
        const [description, setDescription] = useState("");
        const [prix, setPrix] = useState("");
    
    
        const handleAddNewAnalyse = async (e) => {
            e.preventDefault();
            try {
                let obj={
                "nomAnalyse":nomAnalyse,
                "typeAnalyse":typeAnalyse,
                "description":description,
                "prix":prix,
                }
    
                await axios
                    .post(`${urlBakend}/analyse/add`, obj)
                    .then((res) => {
                        toast.success("analyse add with success");
                        setNomAnalyse("");
                        setTypeAnalyse("");
                        setDescription("");
                        setPrix("");
                    });
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
    
    
        return (
            <dev className="page">
                <section className="container add-doctor-form">
                    <h1 className="form-title">Ajouter Analyse</h1>
                    <form onSubmit={handleAddNewAnalyse}>
                        <div className="first-wrapper">
    
                            <div className="inputs">
                            <div class="form-group">
                                <label>Type</label>
                                <input
                                    type="text"
                                    placeholder="Type Analyse"
                                    value={typeAnalyse}
                                    onChange={(e) => setTypeAnalyse(e.target.value)}
                                    className="form-control"
                                />
                                  </div>
                                <div class="form-group">
                                <label>Nom</label>
                                <input
                                    type="text"
                                    placeholder="NomAnalyse"
                                    value={nomAnalyse}
                                    onChange={(e) => setNomAnalyse(e.target.value)}
                                    className="form-control"
                                />
                                </div>
                                <div class="form-group">
                                <label>Description</label>
                                <input
                                    type="text"
                                    placeholder="Description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="form-control"
                                />
                                </div>
                                  <div class="form-group">
                                  <label>Prix</label>
                                <input
                                    type="number"
                                    placeholder="Prix"
                                    value={prix}
                                    onChange={(e) => setPrix(e.target.value)}
                                    className="form-control"
                                />
                                 </div>
                                <button type="submit" className="submit-btn">
                                    Ajouter analyse
                                </button>
                            </div>
                        </div>
                    </form>
                </section>
            </dev>
        );
    };
    
    export default AddNewAnalyse;

   