import logo from "./logo.svg";
import React, { useState } from 'react';
import axios from 'axios';
import "./App.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Profile from "./Pages/Profile";
import Header from "./Pages/Acceuil";
import Register from "./Components/Register";
import PublicRoute from "./routes/PublicRoute";
import PrivateRoute from "./routes/PriveteRoute";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { getusers, userCurrent } from "./redux/userSlice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Verifyaccount from "./Pages/Verifyaccount";
import Forgotpassword from "./Pages/Forgotpassword";
import Reset_password from "./Pages/Reset_password";
import Registerlogin from "./Pages/Registerlogin";
import Analyse from "./Pages/Analyse/Analyse";
import { getAnalyse } from "./redux/analyseSlice/analyseSlice";
import AdminLayout from './Layout/AdminLayout';
import LaboratoireLayout from './Layout/LaboratoireLayout';
import OtherLayout from './Layout/OtherLayout';
import ListePatients from "./Pages/ListePatients";
import AddNewRendezvous from './Pages/Rendezvous';


// --------------------end importation------------------
function App() {
  //verify user is logged in
  const isAuth = localStorage.getItem("token");
  //declaration dipatch
  const dispatch = useDispatch();

  //useEffect & dispatch to get data
  useEffect(() => {
    if (isAuth) {
      dispatch(userCurrent());
    }
    dispatch(getusers());
    dispatch(getAnalyse());

  }, [dispatch]);
  const users = useSelector((state) => state.user?.users);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  return (
    <div>
      <div className="app">
      <ToastContainer />

        <Routes>
          {/* home route */}
          <Route path="/" element={<Header />} /> 
          <Route path="/login" element={<Registerlogin />} />{" "}
          {/* Register route */}
          <Route path="/profile" element={<Profile />} /> {/* Profile route */}
          <Route path="/verify-account/:token" element={<Verifyaccount />} />
          {/*verification compte */}
          <Route path="/forgotpassword" element={<Forgotpassword />} />
          {/* forgot password */}
          <Route path="/reset-password/:token" element={<Reset_password />} />
          {/* reset password */}
          <Route path="/admin/*" element={<AdminLayout />} />
          <Route path="/laboratoire/*" element={<LaboratoireLayout />} />
          <Route path="/other/*" element={<OtherLayout />} />
          <Route path="/analyse" element={<Analyse />} /> {/* analyse route */}
          <Route path="/ListePatients" element={<ListePatients />} /> 
          <Route path="/rendezvous" element={<AddNewRendezvous />} /> 
         




        </Routes>
      </div>


    </div>
  );
}

export default App;
