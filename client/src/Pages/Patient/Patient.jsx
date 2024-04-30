import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { urlBakend } from "../../redux/constatnt"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IoPersonAddSharp } from "react-icons/io5"; 
import { faTrash, faSearch } from "@fortawesome/free-solid-svg-icons";
import Button from "@material-ui/core/Button";
import EditIcon from "@material-ui/icons/Edit";
import { Link } from 'react-router-dom';

const Patient = () => {
    const [patients, setPatients] = useState([]);
    const [editingPatient, setEditingPatient] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [deletingPatientId, setDeletingPatientId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const { data } = await axios.post(
                    `${urlBakend}/user/userByFilter`,
                    {role: 'patient' }
                );
                setPatients(data);
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
        fetchPatients();
    }, []);

    const handleEdit = (patient) => {
        setEditingPatient(patient);
    };

    const handleSave = async (patient) => {
        try {
            await axios.put(`${urlBakend}/user/update/${patient._id}`, patient);
            setEditingPatient(null);
            toast.success("Patient data updated successfully");
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };
    const handleCancel = () => {
        setEditingPatient(null);
    };

    const handleDelete = async (patientId) => {
        setDeletingPatientId(patientId);
        setShowConfirmation(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${urlBakend}/user/delete/${deletingPatientId}`);
            setPatients(patients.filter(patient => patient._id !== deletingPatientId));
            toast.success("Patient deleted successfully");
        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            setShowConfirmation(false);
            setDeletingPatientId(null);
        }
    };
    const filteredPatients = patients.filter(patient =>
        patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.prenom.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <section className="page doctors">
            <h1>Patient</h1>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="search-button">
                    <FontAwesomeIcon icon={faSearch} />
                </button>
                
                <Link to="/laboratoire/addpatient" className="btn">
                <button> <IoPersonAddSharp /> </button>
                </Link>
                <Link to="/laboratoire/updatepatient" className="btn">
                <button> <EditIcon /> </button>
                </Link>
                <Link to="/laboratoire/deletepatient" className="btn">
                <button> <FontAwesomeIcon icon={faTrash} /> </button>
                </Link>
            </div>
            <div className="banner">
                {filteredPatients.length > 0 ? (
                    filteredPatients.map((element) => {
                        return (
                            <div className="card" key={element._id}>
                                {editingPatient && editingPatient._id === element._id ? (
                                    <div className="edit-form">
                                        <input
                                            type="text"
                                            value={editingPatient.nom}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, nom: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingPatient.prenom}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, prenom: e.target.value })}
                                        />
                                        <input
                                            type="email"
                                            value={editingPatient.email}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, email: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingPatient.num_tel}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, num_tel: e.target.value })}
                                        />
                                        <input
                                            type="date"
                                            value={editingPatient.date_naissaince}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, date_naissaince: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingPatient.adresse}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, adresse: e.target.value })}
                                        />
                                        <select
                                            value={editingPatient.gender}
                                            onChange={(e) => setEditingPatient({ ...editingPatient, gender: e.target.value })}
                                        >
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>
    
                                        <button onClick={() => handleSave(editingPatient)}>Save</button>
                                        <button onClick={handleCancel}>Cancel</button>
                                    </div>
                                ) : (
                                    <>
                                        <h4> {`${element.nom} ${element.prenom}`}</h4>
                                        <div className="details">
                                            <p>
                                                Email: <span>{element.email}</span>
                                            </p>
                                            <p>
                                                Telephone: <span>{element.num_tel}</span>
                                            </p>
                                            <p>
                                                date de naissance: <span>{element.date_naissaince?.substring(0, 10)}</span>
                                            </p>
                                            <p>
                                                Adresse: <span>{element.adresse}</span>
                                            </p>

                                            <p>
                                                Genre: <span>{element.gender}</span>
                                            </p>
                                            <p>
                                            <button type="button" className="submit-btn" variant="contained" color="primary"
                                                startIcon={<EditIcon />}
                                                 onClick={() => handleEdit(element)}><div>{<EditIcon />}</div></button>
                                                <span className="space"></span>
                                                <button type="button" className="submit-btn" onClick={() => handleDelete(element._id)}><div>
                                               <FontAwesomeIcon icon={faTrash} /> </div></button>
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <h1>No Registered Patient Found!</h1>
                )}
            </div>
            {showConfirmation && (
                <div className="confirmation">
                    <p>Are you sure you want to delete this patient?</p>
                    <button onClick={confirmDelete}>Yes</button>
                    <button onClick={() => setShowConfirmation(false)}>No</button>
                </div>
            )}
        </section>
    );
};

export default Patient;
