import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faTimesCircle, faClock, faEdit } from "@fortawesome/free-solid-svg-icons";
import { urlBakend } from '../../redux/constatnt';

const ListeRendezVousPatient = () => {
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
            const pendingResponse = await axios.get(`${urlBakend}/rendezvous/pending`);
            const approvedResponse = await axios.get(`${urlBakend}/rendezvous/approved`);
            const rejectedResponse = await axios.get(`${urlBakend}/rendezvous/rejected`);

            setRendezVous(pendingResponse.data);
            setAcceptedRendezVous(approvedResponse.data);
            setRejectedRendezVous(rejectedResponse.data);
        } catch (error) {
            toast.error("Échec de la récupération des rendez-vous");
        }
    };

    useEffect(() => {
        fetchRendezVous();
    }, []);

    const confirmModifyRendezVous = (rendezVousId, date, heure, nomAnalyse) => {
        if (window.confirm("Êtes-vous sûr de vouloir modifier ce rendez-vous ?")) {
            setFormData({
                id: rendezVousId,
                date: date,
                heure: heure,
                nomAnalyse: nomAnalyse
            });
            setShowModifyForm(true);
        }
    };

    const confirmCancelModifyRendezVous = () => {
        if (window.confirm("Êtes-vous sûr de vouloir annuler la modification ?")) {
            setShowModifyForm(false);
        }
    };

    const handleSubmitModifyRendezVous = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`${urlBakend}/rendezvous/update/${formData.id}`, formData);
            toast.success("Rendez-vous mis à jour avec succès");
            setShowModifyForm(false);
            fetchRendezVous(); // Rafraîchir la liste des rendez-vous après modification
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    const confirmDeleteRendezVous = (rendezVousId) => {
        if (window.confirm("Êtes-vous sûr de vouloir annuler ce rendez-vous ?")) {
            setDeleteRendezVousId(rendezVousId);
        }
    };

    const cancelDeleteRendezVous = () => {
        setDeleteRendezVousId(null);
    };

    const handleDeleteRendezVous = async () => {
        try {
            await axios.delete(`${urlBakend}/rendezvous/delete/${deleteRendezVousId}`);
            toast.success("Rendez-vous annulé avec succès");
            setDeleteRendezVousId(null);
            fetchRendezVous(); // Rafraîchir la liste des rendez-vous après suppression
        } catch (error) {
            toast.error("Échec de l'annulation du rendez-vous");
        }
    };

    return (
        <div>
            <h2>Vos rendez-vous</h2>
            {showModifyForm ? (
                <form onSubmit={handleSubmitModifyRendezVous}>
                    <label>Date</label>
                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                    <label>Heure</label>
                    <input
                        type="time"
                        value={formData.heure}
                        onChange={(e) => setFormData({ ...formData, heure: e.target.value })}
                    />
                    <label> Analyse</label>
                    <input
                        type="text"
                        value={formData.nomAnalyse}
                        onChange={(e) => setFormData({ ...formData, nomAnalyse: e.target.value })}
                    />
                    <button type="submit">Modifier</button>
                    <button onClick={() => confirmCancelModifyRendezVous()}>Annuler</button>
                </form>
            ) : deleteRendezVousId ? (
                <div>
                    <p>Êtes-vous sûr de vouloir annuler ce rendez-vous ?</p>
                    <button onClick={handleDeleteRendezVous}>Confirmer</button>
                    <button onClick={cancelDeleteRendezVous}>Annuler</button>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Heure</th>
                            <th>Nom d'analyse</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rendezVous.map((rendezVous) => (
                            <tr key={rendezVous._id}>
                                <td>{rendezVous.date}</td>
                                <td>{rendezVous.heure}</td>
                                <td>{rendezVous.nomAnalyse}</td>
                                <td>
                                    <FontAwesomeIcon icon={faClock} style={{ color: 'blue' }} /> <span style={{ color: 'blue' }}>En attente</span>
                                </td>
                                <td>
                                    <button onClick={() => confirmModifyRendezVous(rendezVous._id, rendezVous.date, rendezVous.heure, rendezVous.nomAnalyse)}><FontAwesomeIcon icon={faEdit} /></button>
                                    <button onClick={() => confirmDeleteRendezVous(rendezVous._id)}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                        {acceptedRendezVous.map((rendezVous) => (
                            <tr key={rendezVous._id}>
                                <td>{rendezVous.date}</td>
                                <td>{rendezVous.heure}</td>
                                <td>{rendezVous.nomAnalyse}</td>
                                <td><FontAwesomeIcon icon={faCheckCircle} style={{ color: 'green' }} /> <span style={{ color: 'green' }}>Accepté</span></td>
                                <td></td>
                            </tr>
                        ))}
                        {rejectedRendezVous.map((rendezVous) => (
                            <tr key={rendezVous._id}>
                                <td>{rendezVous.date}</td>
                                <td>{rendezVous.heure}</td>
                                <td>{rendezVous.nomAnalyse}</td>
                                <td><FontAwesomeIcon icon={faTimesCircle} style={{ color: 'red' }} /> <span style={{ color: 'red' }}>Rejeté</span></td>
                                <td></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ListeRendezVousPatient;