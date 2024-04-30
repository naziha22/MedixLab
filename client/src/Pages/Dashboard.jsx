import React, { useEffect, useState } from "react";
import { isLogin } from "../utils";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { GoCheckCircleFill } from "react-icons/go";
import { AiFillCloseCircle } from "react-icons/ai";
import { urlBakend } from '../redux/constatnt'

const Dashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(isLogin());
    const [laboratoire, setIslaboratoire] = useState({ "firstName": "naziha", "lastName": "rjili" });

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const { data } = await axios.get(
                    `${urlBakend}/rendezvous/all`
                );
                setAppointments(data.rendezvouss);
            } catch (error) {
                setAppointments([]);
                toast.error("Failed to fetch appointments");
            }
        };
        fetchAppointments();
    }, []);

    const handleUpdateStatus = async (appointmentId, status) => {
        try {
            const { data } = await axios.put(
                `${urlBakend}/rendezvous/update/${appointmentId}`,
                { status },
            );
            setAppointments((prevAppointments) =>
                prevAppointments.map((appointment) =>
                    appointment._id === appointmentId
                        ? { ...appointment, status }
                        : appointment
                )
            );
            toast.success("appoeiment is updated");
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };


    if (!isAuthenticated) {
        return <Navigate to={"/"} />;
    }

    return (
        <>
            <section className="dashboard page">
                <div className="banner">
                    <div className="firstBox">

                        <div className="content">
                            <div>
                                <p>Hello ,</p>
                                <h5>
                                    {laboratoire &&
                                        `${laboratoire.firstName} ${laboratoire.lastName}`}{" "}
                                </h5>
                            </div>
                            <p>
                               Welcome
                            </p>
                        </div>
                    </div>
                    <div className="secondBox">
                        <p>Total Appointments</p>
                        <h3>200</h3>
                    </div>
                    <div className="thirdBox">
                        <p>Registered Doctors</p>
                        <h3>7</h3>
                    </div>
                </div>
                <div className="banner">
                    <h5>Appointments</h5>
                    <table>
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Date</th>
                                <th>Doctor</th>
                                <th>typeAnalyse</th>
                                <th>Status</th>
                                <th>Visited</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments && appointments.length > 0
                                ? appointments.map((appointment) => (
                                    <tr key={appointment._id}>
                                        <td>{`${appointment.idPatient.nom} ${appointment.idPatient.prenom}`}</td>
                                        <td>{appointment.date.substring(0, 16)}</td>
                                        <td>{`${appointment.idMedecin.nom} ${appointment.idMedecin.prenom}`}</td>
                                        <td>{appointment.typeAnalyse}</td>
                                        <td>
                                            {appointment.status === "pending" ? (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            handleUpdateStatus(
                                                                appointment._id,
                                                                "approved"
                                                            )
                                                        }
                                                    >
                                                        <GoCheckCircleFill />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleUpdateStatus(appointment._id, "rejected")
                                                        }
                                                    >
                                                        <AiFillCloseCircle />
                                                    </button>
                                                </>
                                            ) : (
                                                appointment.status
                                            )}
                                        </td>
                                        <td>{appointment.visited ? "Yes" : "No"}</td>
                                    </tr>
                                ))
                                : null}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
};

export default Dashboard;


