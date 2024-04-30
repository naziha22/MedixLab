import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { urlBakend } from "../../redux/constatnt"

const Analyse = () => {
    const [analyses, setAnalyses] = useState([]);
    const [formData, setFormData] = useState({
        id: "",
        nomAnalyse: "",
        typeAnalyse: "",
        description: "",
        prix: ""
    });
    const [showModifyForm, setShowModifyForm] = useState(false); // Définir showModifyForm ici
    const fetchAnalyses = async () => {
        try {
            const response = await axios.get(`${urlBakend}/analyse`);
            setAnalyses(response.data);
        } catch (error) {
            toast.error("Échec de la récupération des analyses");
        }
    };

    useEffect(() => {
        fetchAnalyses();
    }, []);

    const handleModify = async (id) => {
        try {
            const response = await axios.get(`${urlBakend}/analyse/get/${id}`);
            const analyse = response.data;
    
            // Afficher les données de l'analyse dans le formulaire de modification
            setFormData({
                id: analyse._id,
                nomAnalyse: analyse.nomAnalyse,
                typeAnalyse: analyse.typeAnalyse,
                description: analyse.description,
                prix: analyse.prix
            });
    
            // Afficher le formulaire de modification
            setShowModifyForm(true);
        } catch (error) {
            // Gérer les erreurs
            console.error(error);
            toast.error("Erreur lors de la récupération de l'analyse à modifier");
        }
    };

    const handleSave = async () => {
        try {
            await axios.put(`${urlBakend}/analyse/update/${formData.id}`, formData);
            toast.success("Analyse mise à jour avec succès");
            fetchAnalyses();
            setFormData({
                id: "",
                nomAnalyse: "",
                typeAnalyse: "",
                description: "",
                prix: ""
            });
        } catch (error) {
            console.error(error);
            toast.error("Erreur lors de la mise à jour de l'analyse");
        }
    };

    const handleCancel = () => {
        setFormData({
            id: "",
            nomAnalyse: "",
            typeAnalyse: "",
            description: "",
            prix: ""
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette analyse ?")) {
            try {
                await axios.delete(`${urlBakend}/analyse/delete/${id}`);
                toast.success("Analyse supprimée avec succès");
                fetchAnalyses();
            } catch (error) {
                toast.error("Échec de la suppression de l'analyse");
            }
        }
    };

    return (
        <div>
            <h2>Liste des analyses</h2>
            <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Prix</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {analyses.map((analyse) => (
                        <tr key={analyse._id}>
                            <td>{analyse.nomAnalyse}</td>
                            <td>{analyse.typeAnalyse}</td>
                            <td>{analyse.description}</td>
                            <td>{analyse.prix}</td>
                            <td>
                                <button onClick={() => handleModify(analyse._id)}>Modifier</button>
                                <button onClick={() => handleDelete(analyse._id)}>Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {formData.id && (
                <div>
                    <h3>Modifier l'analyse</h3>
                    <label>Nom de l'analyse:</label>
                    <input
                        type="text"
                        value={formData.nomAnalyse}
                        onChange={(e) => setFormData({ ...formData, nomAnalyse: e.target.value })}
                    />
                    <label>Type de l'analyse:</label>
                    <input
                        type="text"
                        value={formData.typeAnalyse}
                        onChange={(e) => setFormData({ ...formData, typeAnalyse: e.target.value })}
                    />
                    <label>Description de l'analyse:</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                    <label>Prix de l'analyse:</label>
                    <input
                        type="number"
                        value={formData.prix}
                        onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
                    />
                    <button onClick={handleSave}>Enregistrer les modifications</button>
                    <button onClick={handleCancel}>Annuler</button>
                </div>
            )}
        </div>
    );
};

export default Analyse;