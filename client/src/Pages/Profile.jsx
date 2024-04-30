import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/userSlice/userSlice";
import { updateUserProfilePicture } from "../redux/userSlice/userSlice"; // Ajouter l'action pour mettre à jour la photo de profil
import "../styles/Profile.css";
import {utillogout} from '../utils'

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // get current user with selector
  const user = useSelector((state) => state.user?.user);

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    // Envoi de la photo de profil à mettre à jour vers le backend
    const formData = new FormData();
    formData.append("profilePicture", selectedFile);
    dispatch(updateUserProfilePicture(formData)).then(() => {
      // Mise à jour de la photo de profil locale après le téléchargement réussi
      const updatedUser = { ...user, profilePicture: URL.createObjectURL(selectedFile) };
      dispatch(updateUserProfilePicture(updatedUser));
    });
  };

  return (
    <>
      {user?.isActivated === true ? (
        <div className="profile">
          <div className="profile-header">
            <div className="profile-picture">
              {user?.profilePicture ? (
                <img src={user?.profilePicture} alt="Profile" />
              ) : (
                <div className="empty-profile" />
              )}
              <input type="file" onChange={handleFileChange} />
              <button onClick={handleUpload}>Upload</button>
            </div>
            <h1>{user?.username}</h1>
          </div>
          <div className="profile-details">
            <p>
              <strong>Nom:</strong> {user?.nom}
            </p>
            <p>
              <strong>Prénom:</strong> {user?.prenom}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <h4
              onClick={() => {
                dispatch(logout());
                navigate("/");
              }}
            >
              Logout
            </h4>
          </div>
        </div>
      ) : (
        <div className="validateaccount">
          <div className="validate-content">
            Your account is currently inactive. Please check your email for
            instructions on how to activate it.
          </div>
          <h4
              onClick={() => {
                dispatch(logout());
                utillogout("/");

              }}
            >
              Logout
            </h4>
        </div>
      )}
    </>
  );
};

export default Profile;