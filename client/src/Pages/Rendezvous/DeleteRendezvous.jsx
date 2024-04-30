import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { urlBakend } from "../../redux/constatnt";

const DeleteRendezvous = () => {
    const [rendezvousId, setRendezvousId] = useState("");

    const handleDeleteRendezvous = async (e) => {
        e.preventDefault();
        try {
            await axios
                .delete(`${urlBakend}/rendezvous/delete/${rendezvousId}`)
                .then((res) => {
                    toast.success("Rendezvous deleted successfully");
                    setRendezvousId("");
                });
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };

    return (
        <dev className="page">
            <section className="container remove-rendezvous-form">
                <h1 className="form-title">REMOVE A RENDEZVOUS</h1>
                <form onSubmit={handleDeleteRendezvous}>
                    <div className="first-wrapper">
                        <div className="inputs">
                            <div className="form-group">
                                <label>Rendezvous ID</label>
                                <input
                                    type="text"
                                    placeholder="Rendezvous ID"
                                    value={rendezvousId}
                                    onChange={(e) => setRendezvousId(e.target.value)}
                                    className="form-control"
                                />
                            </div>
                            <button type="submit" className="submit-btn">
                                Delete Rendezvous
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        </dev>
    );
};

export default DeleteRendezvous;