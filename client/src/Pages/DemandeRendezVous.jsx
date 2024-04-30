import React, { useState } from "react";
import axios from "axios";
import { useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { urlBakend } from '../redux/constatnt';

const DemandeRendezVous = () => {
    const [formData, setFormData] = useState({
       
        
        date: "",
        nomAnalyse: "",
        heure: "",
        status: "pending"
    });

    const analyse = useSelector((state) => state?.analyse?.analyse);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Récupérer le nom du compte à partir du système d'authentification
            const nomCompte = localStorage.getItem('nomCompte'); // Assurez-vous de stocker le nom du compte dans 'localStorage' lors de la connexion

            const dataToSend = {
                ...formData,
                nomCompte: nomCompte
            };
            await axios.post(`${urlBakend}/rendezvous/add`, dataToSend);
            toast.success("Demande de rendez-vous envoyée avec succès");
            setFormData({
              
               
                date: "",
                nomAnalyse: "",
                heure: "",
                status: "pending"
            });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Nom d'analyse:
                <input
                    type="text"
                    name="nomAnalyse"
                    value={formData.nomAnalyse}
                    onChange={handleChange}
                    required />
               
            </label>
            <label>
                Date:
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
            </label>
            <label>
                Heure:
                <input
                    type="time"
                    name="heure"
                    value={formData.heure}
                    onChange={handleChange}
                    required
                />
            </label>
            <label>
                Status:
                <input
                    type="text"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                />
            </label>
            <button type="submit">Envoyer la demande</button>
        </form>
    );
};

export default DemandeRendezVous;