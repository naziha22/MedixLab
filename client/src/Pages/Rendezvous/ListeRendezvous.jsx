import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faTimesCircle, faClock, faEdit } from "@fortawesome/free-solid-svg-icons";
import { urlBakend } from '../../redux/constatnt';

const ListeRendezVous = () => {
    const [rendezVous, setRendezVous] = useState([]);
    const [acceptedRendezVous, setAcceptedRendezVous] = useState([]);
    const [rejectedRendezVous, setRejectedRendezVous] = useState([]);
    const [showModifyForm, setShowModifyForm] = useState(false);
    const [formData, setFormData] = useState({
        id: "",
        date: "",
        heure: "",
        nomAnalyse: ""
    });
    const [deleteRendezVousId, setDeleteRendezVousId] = useState(null);

    const fetchRendezVous = async () => {
        try {
            const approvedResponse = await axios.get(`${urlBakend}/rendezvous/approved`);
            setAcceptedRendezVous(approvedResponse.data);
        } catch (error) {
            toast.error("Échec de la récupération des rendez-vous");
        }
    };

    useEffect(() => {
        fetchRendezVous();
    }, []);

    const handleValidateRendezVous = async (rendezVousId) => {
        try {
            await axios.put(`${urlBakend}/rendezvous/update/${rendezVousId}`, { status: "valide" });
            toast.success("Rendez-vous validé avec succès");
            fetchRendezVous(); // Rafraîchir la liste des rendez-vous après validation
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    const handleDeleteRendezVous = async (rendezVousId) => {
        try {
            const rendezVousToDelete = acceptedRendezVous.find(rendezVous => rendezVous._id === rendezVousId);
            if (rendezVousToDelete) {
                await axios.delete(`${urlBakend}/rendezvous/delete/${rendezVousId}`);
                toast.success("Rendez-vous supprimé avec succès");
                fetchRendezVous(); // Rafraîchir la liste des rendez-vous après suppression
            } else {
                toast.error("Vous ne pouvez pas supprimer un rendez-vous validé.");
            }
        } catch (error) {
            toast.error("Échec de la suppression du rendez-vous");
        }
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
                    {acceptedRendezVous.map((rendezVous) => (
                        <tr key={rendezVous._id}>
                            <td>{rendezVous.date}</td>
                            <td>{rendezVous.heure}</td>
                            <td>{rendezVous.nomAnalyse}</td>
                            <td><FontAwesomeIcon icon={faCheckCircle} style={{ color: 'green' }} /> <span style={{ color: 'green' }}>Accepté</span></td>
                            <td>
                                <button onClick={() => handleValidateRendezVous(rendezVous._id)}>Valider</button>
                                <button onClick={() => handleDeleteRendezVous(rendezVous._id)}>Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListeRendezVous;