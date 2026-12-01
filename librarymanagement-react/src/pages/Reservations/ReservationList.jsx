import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import api from "../../services/api";

function ReservationList() {
    const navigate = useNavigate();
    const[reservations, setReservations] = useState([]);
    const[search, setSearch] = useState("");

    useEffect(() => {
        loadReservations();
    }, []);

    const loadReservations = async() => {
        const res=await api.get("/Reservations");
        setReservations(res.data);
    };

    const cancelReservation = async (id) => {
        if (!window.confirm("CancelReservation?"))
            return;
        await api.delete('/Reservations/${id}');
        loadReservations();
    };

    const filtered = reservations.filter( x => 
        x.book.title.toLowerCase().includes(search.toLowerCase()) ||
        x.member.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>

            <div className="d-flex justify-content-betwwen mb-3">

                <input
                    className="form-control w-25"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Link 
                    to="/reservations/add"
                    className="btn btn-primary"
                >
                    Reserve Book 
                </Link>

            </div>

            <table className="table table-borderd table-hover">

                <thead className="table-dark">
                    <tr>
                        <th>Book</th>
                        <th>Member</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        filtered.map(item => (
                            <tr key={item.reservationId}>
                                <td>{item.book.title}</td>
                                <td>{item.member.fullName}</td>
                                <td>{item.reservationDate.substring(0,10)}</td>
                                <td>
                                    <span className="badge bg-warning">
                                        {item.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn btn-danger btn-sm" onClick={() => cancelReservation(item.reservationId)}>
                                        Cancel
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default ReservationList;