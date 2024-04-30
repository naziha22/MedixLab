import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../redux/constatnt";

const AddNewRendezvous = () => {
    // State for form fields
    const [nomPatient, setNomPatient] = useState("");
    const [nomMedecin, setNomMedecin] = useState("");
    const [nomAnalyse, setNomAnalyse] = useState("");
    const [date, setDate] = useState("");
    const [heure, setHeure] = useState("");

    // Function to handle form submission
    const handleAddNewRendezvous = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${urlBakend}/rendezvous/add`, { nomPatient, nomMedecin, nomAnalyse, date, heure });
            toast.success("Demande de rendez-vous envoyée avec succès");
            // Reset form fields
            setNomPatient("");
            setNomMedecin("");
            setNomAnalyse("");
            setDate("");
            setHeure("");
        } catch (error) {
            toast.error("Erreur lors de l'envoi de la demande de rendez-vous");
        }
    };

    return (
        <div>
            <h1>Ajouter Rendez-vous</h1>
            <form onSubmit={handleAddNewRendezvous}>
                <div>
                    <label>Votre Nom</label>
                    <input
                        type="text"
                        placeholder="Nom"
                        value={nomPatient}
                        onChange={(e) => setNomPatient(e.target.value)}
                    />
                </div>
                <div>
                    <label>Nom de medecin</label>
                    <input
                        type="text"
                        placeholder="Prénom"
                        value={nomMedecin}
                        onChange={(e) => setNomMedecin(e.target.value)}
                    />
                </div>
                <div>
                    <label>Nom Analyse</label>
                    <input
                        type="text"
                        placeholder="Nom Analyse"
                        value={nomAnalyse}
                        onChange={(e) => setNomAnalyse(e.target.value)}
                    />
                </div>
                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        placeholder="Date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
                <div>
                    <label>Heure</label>
                    <input
                        type="time"
                        placeholder="Heure"
                        value={heure}
                        onChange={(e) => setHeure(e.target.value)}
                    />
                </div>
                <button type="submit">Envoyer demande</button>
            </form>
        </div>
    );
};
export default AddNewRendezvous;