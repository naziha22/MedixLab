import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { urlBakend } from '../redux/constatnt';

const ListeDemandesRendezVous = () => {
    const [demandes, setDemandes] = useState([]);

    useEffect(() => {
        const fetchDemandes = async () => {
            try {
                const { data } = await axios.get(
                    `${urlBakend}/rendezvous/all`
                );
                setDemandes(data.rendezvouss);
            } catch (error) {
                toast.error("Failed to fetch demands");
            }
        };
        fetchDemandes();
    }, []);

    const handleUpdateStatus = async (demandeId, status) => {
        try {
            // Envoyer la requête pour mettre à jour le statut de la demande dans la base de données
            await axios.put(
                `${urlBakend}/rendezvous/update/${demandeId}`,
                { status },
            );

            // Supprimer la demande de la liste si elle a été rejetée ou approuvée
            if (status === "rejected" || status === "approved") {
                setDemandes((prevDemandes) =>
                    prevDemandes.filter((demande) => demande._id !== demandeId)
                );
            }

            toast.success("Demande mise à jour avec succès");
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <div>
            <h2>Liste des demandes de rendez-vous</h2>
            <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Date</th>
                        <th>Heure</th>
                        <th>Analyse</th>
                        <th>Statut</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {demandes.map((demande) => (
                        demande.status === "pending" && (
                            <tr key={demande._id}>
                                <td>{demande.nom}</td>
                                <td>{demande.prenom}</td>
                                <td>{demande.date}</td>
                                <td>{demande.heure}</td>
                                <td>{demande.nomAnalyse}</td>
                                <td>{demande.status}</td>
                                <td>
                                    <button onClick={() => handleUpdateStatus(demande._id, "approved")}>
                                        Approuver
                                    </button>
                                    <button onClick={() => handleUpdateStatus(demande._id, "rejected")}>
                                        Rejeter
                                    </button>
                                </td>
                            </tr>
                        )
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default ListeDemandesRendezVous;