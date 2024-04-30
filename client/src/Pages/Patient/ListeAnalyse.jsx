import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { faTrash, faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../styles/Analyse.css";

const ListeAnalyse = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const analyse = useSelector((state) => state?.analyse?.analyse);

    // Filtrer les analyses en fonction du terme de recherche
    const filteredAnalyse = analyse?.filter(el => el?.nom.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div>
            <input
                    type="text"
                    placeholder="Search by name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="search-button">
                    <FontAwesomeIcon icon={faSearch} />
                </button>
            <table>
                <thead>
                    <tr>
                        <th>Type d'analyse</th>
                        <th>Nom</th>
                        <th>Description</th>
                        <th>Prix</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAnalyse?.map((el, index) => (
                        <tr key={index}>
                            <td>{el?.typeAnalyse}</td>
                            <td>{el?.nom}</td>
                            <td>{el?.description}</td>
                            <td>{el?.prix}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ListeAnalyse;