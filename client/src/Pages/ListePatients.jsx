import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { urlBakend } from "../redux/constatnt"
import { Link } from 'react-router-dom';


const ListePatients = () => {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await axios.post(
                    `${urlBakend}/user/userByFilter`,
                    {role:'patient'}
                );
                setDoctors(data);
            } catch (error) {
                toast.error(error.response.data.message);
            }
        };
        fetchDoctors();
    }, []);


    return (
        <section className="page doctors">
            <h1>Liste de Patient</h1>
            <div className="banner">
                {doctors && doctors.length > 0 ? (
                    doctors.map((element) => {
                        return (
                            <div className="card">
                               
                                <h4>{`${element.nom} ${element.prenom}`}</h4>
                                <div className="details">
                                    <p>
                                        Email: <span>{element.email}</span>
                                    </p>
                                    <p>
                                        Phone: <span>{element.num_tel}</span>
                                    </p>
                                    <p>
                                        DOB: <span>{element.date_naissaince?.substring(0, 10)}</span>
                                    </p>
                                    <p>
                                        Adresse: <span>{element.adresse}</span>
                                    </p>
                          
                                    <p>
                                        Gender: <span>{element.sexe}</span>
                                    </p>
                                    <p>
                                        Resultat: <Link to="/ListePatients" className="btn">
                                        <button type="submit" className="submit-btn">Voir Resultat</button>
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <h1>No Registered Patient Found!</h1>
                )}
            </div>
        </section>
    );
};

export default ListePatients;