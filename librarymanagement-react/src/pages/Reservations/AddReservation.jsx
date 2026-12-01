import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddReservation() {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [members, setMembers] = useState([]);
    const [reservation, setReservation] = useState({
        bookId: "",
        memberId: "",
        reservationDate: ""
    });

    useEffect(() => {
        loadBooks();
        loadMembers();
    }, []);

    const loadBooks = async () => {
        const res = await api.get("/Books");
        setBooks(res.data);
    };

    const loadMembers = async () => {
        const res = await api.get("/Members");
        setMembers(res.data);
    };

    const handleChange = (e) => {
        setReservation({
            ...reservation,
            [e.target.name]: e.target.value
        });
    };

    const saveReservation = async (e) => {
        e.preventDefault();
        await api.post("/Reservations", reservation);
        navigate("/reservations");
    };
    return (
        <div className="container mt-4">
            <h3>Reserve Book</h3>
            <button
                className="btn btn-secondary mb-3"
                onClick={() => navigate("/reservations")}
            >
                ← Back
            </button>

            <form onSubmit={saveReservation}>
                <select
                    name="bookId"
                    className="form-select mb-3"
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Select Book
                    </option>
                    {
                        books.map(book => (
                            <option
                                key={book.bookId}
                                value={book.bookId}
                            >
                                {book.title}
                            </option>
                        ))
                    }
                </select>

                <select
                    name="memberId"
                    className="form-select mb-3"
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Select Member
                    </option>
                    {
                        members.map(member => (
                            <option
                                key={member.memberId}
                                value={member.memberId}
                            >
                                {member.fullName}
                            </option>
                        ))
                    }
                </select>
                
                <input
                    type="date"
                    name="reservationDate"
                    className="form-control mb-3"
                    onChange={handleChange}
                    required
                />
                <button className="btn btn-primary">
                    Reserve Book
                </button>
            </form>
        </div>
    );
}

export default AddReservation;