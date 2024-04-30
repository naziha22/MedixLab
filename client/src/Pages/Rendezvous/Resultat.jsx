import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { urlBakend } from '../../redux/constatnt';

const Resultat = () => {
    const [rendezVous, setRendezVous] = useState([]);

    const fetchRendezVous = async () => {
        try {
            const response = await axios.get(`${urlBakend}/rendezvous/all`);
            setRendezVous(response.data.rendezvouss);
        } catch (error) {
            toast.error("Échec de la récupération des rendez-vous");
        }
    };

    useEffect(() => {
        fetchRendezVous();
    }, []);

    const handleUpdateResultat = async (rendezVousId) => {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'application/pdf';
    
        fileInput.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;
    
            const formData = new FormData();
            formData.append('file', file);
    
            try {
                const response = await axios.put(`${urlBakend}/rendezvous/update/${rendezVousId}`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
                toast.success("Résultat ajouté avec succès");
                fetchRendezVous(); // Rafraîchir la liste des rendez-vous après ajout du résultat
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
    
        fileInput.click();
    };

    return (
        <div>
            <h2>Vos rendez-vous</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Heure</th>
                        <th>Type d'analyse</th>
                        <th>Statut</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {rendezVous.map((rendezVous) => (
                         rendezVous.status === "valide" && (
                        <tr key={rendezVous._id}>
                            <td>{rendezVous.date}</td>
                            <td>{rendezVous.heure}</td>
                            <td>{rendezVous.nomAnalyse}</td>
                            <td>{rendezVous.status}</td>
                            <td>
                            {rendezVous.status === 'valide' && rendezVous.resultat ? (
                    <a href={`${urlBakend}/rendezvous/resultat/${rendezVous._id}`} target="_blank" rel="noopener noreferrer">Voir résultat</a>
                ) : (
                    <button onClick={() => handleUpdateResultat(rendezVous._id)}>Ajouter Résultat</button>
                )}
            </td>
        </tr>
    )
))}
                </tbody>
            </table>
        </div>
    );
};

export default Resultat;