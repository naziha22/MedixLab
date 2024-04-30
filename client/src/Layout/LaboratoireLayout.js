import Users from '../Pages/Users';
import Sidebar from '../Components/Sidebar'
import { Outlet,Routes, Route } from 'react-router-dom';
import NotFound from '../Components/NotFound'
import AddNewDoctor from '../Pages/Doctors/AddNewDoctor';
import DeleteDoctor from '../Pages/Doctors/DeleteDoctor';
import Doctors from '../Pages/Doctors/Doctors';
import Patient from '../Pages/Patient/Patient';
import AddNewPatient from '../Pages/Patient/AddNewPatient';
import UpdatePatient from '../Pages/Patient/UpdatePatient';
import DeletePatient from '../Pages/Patient/DeletePatient';
import ListeAnalyse from '../Pages/Patient/ListeAnalyse';
import ListeRendezVousPatient from '../Pages/Patient/ListeRendezVousPatient';
import AddNewRendezvous from '../Pages/Rendezvous';
import AddNewAnalyse from '../Pages/Analyse/AddNewAnalyse';
import Analyse from '../Pages/Analyse/Analyse';
import DeleteAnalyse from '../Pages/Analyse/DeleteAnalyse';
import Dashboard from '../Pages/Dashboard';
import DemandeRendezVous from '../Pages/DemandeRendezVous';
import ListeDemandesRendezVous from '../Pages/ListeDemandesRendezVous';
import DeleteRendezvous from '../Pages/Rendezvous/DeleteRendezvous';
import ListeRendezVous from '../Pages/Rendezvous/ListeRendezvous';
import Resultat from '../Pages/Rendezvous/Resultat';

const LaboratoireLayout = () => {
    return (

        <div className='d-flex'>
            <div >
                <Sidebar />
            </div>
            <div className="w-100 content">
                <Routes>
                    <Route path="/users" element={<Users/>} />
                    <Route path="/doctore" element={<Doctors/>} />
                    <Route path="/adddoctore" element={<AddNewDoctor/> } />
                    <Route path="/deletedoctore" element={<DeleteDoctor/> } />

                    <Route path="/patient" element={<Patient/>} />
                    <Route path="/addpatient" element={<AddNewPatient/> } />
                    <Route path="/deletepatient" element={<DeletePatient/> } />
                    <Route path="/listeanalyse" element={<ListeAnalyse/> } />
                    <Route path="/updatepatient" element={<UpdatePatient/> } />
                    <Route path="/ListeRendezVousPatient" element={<ListeRendezVousPatient/> } />
                    <Route path="/rendezvous" element={<AddNewRendezvous/> } />
                    <Route path="/addanalyse" element={<AddNewAnalyse/> } />
                    <Route path="/analyse" element={<Analyse/> } />
                    <Route path="/deleteanalyse" element={<DeleteAnalyse/> } />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/demanderendezvous" element={<DemandeRendezVous />} />
                    <Route path="/ListeDemandesRendezVous" element={<ListeDemandesRendezVous />} />
                    <Route path="/deleterendezvous" element={<DeleteRendezvous />} />
                    <Route path="/ListeRendezvous" element={<ListeRendezVous />} />
                    <Route path="/Resultat" element={<Resultat />} />
                    <Route path="*" element={<NotFound />} />

                </Routes>
            </div>
        </div>
    );
};

export default LaboratoireLayout;
