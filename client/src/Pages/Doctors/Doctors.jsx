import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { urlBakend } from "../../redux/constatnt"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faSearch } from "@fortawesome/free-solid-svg-icons";
import { IoPersonAddSharp } from "react-icons/io5"; // Use IoPersonAddOutline for nurse icon
import Button from "@material-ui/core/Button";
import EditIcon from "@material-ui/icons/Edit";
import { Link } from 'react-router-dom';

const Doctor = () => {
    const [doctors, setDoctors] = useState([]);
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [deletingDoctorId, setDeletingDoctorId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await axios.post(
                    `${urlBakend}/user/userByFilter`,
                    { role: 'medecin' }
                );
                setDoctors(data);
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
        fetchDoctors();
    }, []);

    const handleEdit = (doctor) => {
        setEditingDoctor(doctor);
    };

    const handleSave = async (doctor) => {
        try {
            await axios.put(`${urlBakend}/user/update/${doctor._id}`, doctor);
            setEditingDoctor(null);
            toast.success("doctor data updated successfully");
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };
    const handleCancel = () => {
        setEditingDoctor(null);
    };

    const handleDelete = async (doctorId) => {
        setDeletingDoctorId(doctorId);
        setShowConfirmation(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${urlBakend}/user/delete/${deletingDoctorId}`);
            setDoctors(doctors.filter(doctor => doctor._id !== deletingDoctorId));
            toast.success("doctors deleted successfully");
        } catch (error) {
            toast.error(error.response.data.message);
        } finally {
            setShowConfirmation(false);
            setDeletingDoctorId(null);
        }
    };
    const filteredDoctors = doctors.filter(doctor =>
        doctor.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.prenom.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <section className="page doctors">
            <h1>Doctor</h1>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Rechercher par nom"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="search-button">
                    <FontAwesomeIcon icon={faSearch} />
                </button>
                <Link to="/laboratoire/adddoctore" className="btn">
                <button> <IoPersonAddSharp /> </button>
                </Link>
                <Link to="/laboratoire/deletedoctore" className="btn">
                <button> <FontAwesomeIcon icon={faTrash} /> </button>
                </Link>
            </div>
            <div className="banner">
                {filteredDoctors.length > 0 ? (
                    filteredDoctors.map((element) => {
                        return (
                            <div className="card" key={element._id}>
                                {editingDoctor && editingDoctor._id === element._id ? (
                                    <div className="edit-form">
                                        <input
                                            type="text"
                                            value={editingDoctor.nom}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, nom: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingDoctor.prenom}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, prenom: e.target.value })}
                                        />
                                        <input
                                            type="email"
                                            value={editingDoctor.email}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, email: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingDoctor.num_tel}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, num_tel: e.target.value })}
                                        />
                                        <input
                                            type="date"
                                            value={editingDoctor.date_naissaince}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, date_naissaince: e.target.value })}
                                        />
                                        <input
                                            type="text"
                                            value={editingDoctor.adresse}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, adresse: e.target.value })}
                                        />
                                        <select
                                            value={editingDoctor.gender}
                                            onChange={(e) => setEditingDoctor({ ...editingDoctor, gender: e.target.value })}
                                        >
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>
    
                                        <button onClick={() => handleSave(editingDoctor)}>Save</button>
                                        <button onClick={handleCancel}>Cancel</button>
                                    </div>
                                ) : (
                                    <>
                                        <h4>{`${element.nom} ${element.prenom}`}</h4>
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

export default Doctor;
