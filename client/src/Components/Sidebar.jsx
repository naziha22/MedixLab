import React, { useState, useRef, useEffect } from "react";
import { TiHome } from "react-icons/ti";
import { RiLogoutBoxFill } from "react-icons/ri";
import { AiFillMessage } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaUserDoctor } from "react-icons/fa6";
import { MdAddModerator } from "react-icons/md";
import { IoPersonAddSharp } from "react-icons/io5"; // Use IoPersonAddOutline for nurse icon
import { BsPeopleFill } from "react-icons/bs"; // New icon for patients
import { HiUserGroup } from "react-icons/hi"; // New icon for receptionists
import axios from "axios";
import { toast } from "react-toastify";
import { isLogin,GetRole , logout } from '../utils'
import { Link } from 'react-router-dom';
import { urlBakend } from '../redux/constatnt'

const Sidebar = () => {
    const [show, setShow] = useState(false);
    const sidebarRef = useRef(null);

    const [isAuthenticated, setIsAuthenticated ] = useState(isLogin());
    const [role, setrole] = useState(GetRole());
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setShow(false);
            }
        };
  let role = GetRole();
  if(role){
    setrole(role)
  }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = async () => {
        logout()
    };



    return (
        <>
            <nav ref={sidebarRef} className={show ? "show sidebar" : "sidebar p-3"}>
                {console.log(role)}
                <div className="card">
                    <div className="text-center">
                        <img src={"/assets/images.jpeg"} alt="Logo" className="logo-container rounded-circle w-50" />
                    </div>
                    { role =="administrateur" && <>
                   
                    <Link to="/admin/addlaboratoire" className="btn">
                    <div className="btn">
                        <MdAddModerator />
                        <span>Add laboratoire</span>
                    </div>
                    </Link>
                    <Link to="/admin/laboratoire" className="btn">
                    <div className="btn">
                        <MdAddModerator />
                        <span>List laboratoire</span>
                    </div>
                    </Link>
                    <Link to="/admin/updatelaboratoire" className="btn">
                    <div className="btn">
                        <MdAddModerator />
                        <span>Modifier laboratoire</span>
                    </div>
                    </Link>
                    <Link to="/admin/deletelaboratoire" className="btn">
                    <div className="btn">
                        <MdAddModerator />
                        <span>Supprimer laboratoire</span>
                    </div>
                    </Link>
                    </>
}
  { role =="laboratoire" && <>          <Link to="/laboratoire/doctore" className="btn">
                    <div className="btn">
                        <FaUserDoctor />
                        <span>Espace Medecin</span>
                    </div>
                    </Link>
                    <Link to="/laboratoire/patient" className="btn">
                    <div >
                        <BsPeopleFill />
                        <span>Espace Patients</span>
                    </div>
                    </Link>
                    <Link to="/laboratoire/updatepatient" className="btn">
                    <div className="btn">
                     <IoPersonAddSharp />
                      <span>Modifier Patient</span>
                       </div>
                       </Link> 
                    <Link to="/laboratoire/addanalyse" className="btn">

                    <div className="btn">
                        <IoPersonAddSharp />
                        <span>ajouter Analyse</span>
                    </div>
                    </Link> 
                    <Link to="/laboratoire/analyse" className="btn">

                    <div className="btn">
                        <IoPersonAddSharp />
                        <span>Analyse</span>
                    </div>
                    </Link> 
                    <Link to="/laboratoire/deleteanalyse" className="btn">

                    <div className="btn">
                        <IoPersonAddSharp />
                        <span>Supprimer Analyse</span>
                    </div>
                    </Link> 
                    <Link to="/laboratoire/dashboard" className="btn">
                        <div>
                            <TiHome />
                            <span>Home</span>
                        </div>
                    </Link>
                    <Link to="/laboratoire/ListeDemandesRendezVous" className="btn">
                        <div>
                            <TiHome />
                            <span>Rendv</span>
                        </div>
                    </Link>
                    <Link to="/laboratoire/ListeRendezvous" className="btn">
                    <div >
                        <BsPeopleFill />
                        <span>RDV Accepté </span>
                    </div>
                    </Link>
                    <Link to="/laboratoire/Resultat" className="btn">
                    <div >
                        <BsPeopleFill />
                        <span>Resultat </span>
                    </div>
                    </Link>
                    
                    
                    </> }
                    { role =="medecin" && <>   <Link to="/ListePatients" className="btn">
                
                    <div className="btn">
                        <HiUserGroup />
                        <span>Liste de patient</span>
                    </div></Link>
                    <Link to="/analyse" className="btn">
                    <div className="btn">
                        <AiFillMessage />
                        <span>Liste des analyses</span>
                    </div></Link>
                    </>
                    }
                    { role =="patient" && <>   <Link to="/laboratoire/doctore" className="btn">
                
                <div className="btn">
                    <HiUserGroup />
                    <span>Liste de médecin</span>
                </div></Link>
                <Link to="/laboratoire/listeanalyse" className="btn">
                <div className="btn">
                    <AiFillMessage />
                    <span>Liste des analyses</span>
                </div></Link>
                <Link to="/laboratoire/demanderendezvous" className="btn">
                <div className="btn">
                    <AiFillMessage />
                    <span>Rendez-vous</span>
                </div></Link>
                <Link to="/laboratoire/ListeRendezVousPatient" className="btn">
                <div className="btn">
                    <AiFillMessage />
                    <span>Liste Rendez-vous</span>
                </div></Link>
                <Link to="/laboratoire/demanderendezvous" className="btn">
                <div className="btn">
                    <AiFillMessage />
                    <span>Espace Resultat</span>
                </div></Link>
                <Link to="/laboratoire/deleterendezvous" className="btn">
                <div className="btn">
                    <AiFillMessage />
                    <span>Rdv</span>
                </div></Link>
                </>
                }
                    <div className="btn" onClick={handleLogout}>
                        <RiLogoutBoxFill />
                        <span>Deconnexion</span>
                    </div>
                </div>
            </nav>

        </>
    );
};

export default Sidebar;