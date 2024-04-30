
import Users from '../Pages/Users';
import Sidebar from '../Components/Sidebar'
import { Routes, Route, Outlet } from 'react-router-dom';
import NotFound from '../Components/NotFound'
import Laboratoire from '../Pages/Laboratoire/Laboratoire'
import AddNewLaboratoire from '../Pages/Laboratoire/AddNewLaboratoire'
import DeleteLaboratoire from '../Pages/Laboratoire/DeleteLaboratoire'
import UpdateLaboratoire from '../Pages/Laboratoire/UpdateLaboratoire'

const AdminLayout = () => {


    return (

        <div className='d-flex'>
            <div >
                <Sidebar />
            </div>
            <div className=" content w-100">
                <Routes >
                    
                    <Route path="/users" element={<Users />} />
                    <Route path="/addlaboratoire" element={<AddNewLaboratoire />} />
                    <Route path="/laboratoire" element={<Laboratoire />} />
                    <Route path="/deletelaboratoire" element={<DeleteLaboratoire />} />
                    <Route path="/updatelaboratoire" element={<UpdateLaboratoire />} />
                    <Route path="*" element={<NotFound />} />
                    
                </Routes >
            </div>
        </div>
    );
};

export default AdminLayout;
