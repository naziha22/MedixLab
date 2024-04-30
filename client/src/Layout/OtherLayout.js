import Users from '../Pages/Users';
import Sidebar from '../Components/Sidebar'
import { Outlet,Routes, Route } from 'react-router-dom';
import NotFound from '../Components/NotFound'
const OtherLayout = () => {
    return (
        <div className='d-flex'>
            <div className=''>
                <Sidebar />
            </div>

            <div className="content">
                <Routes>
                    <Route path="/pages" component={Users} />
                    <Route path="*" element={<NotFound />} />

                </Routes>
            </div>
        </div>
    );
};

export default OtherLayout;
