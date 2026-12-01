import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function ReturnBook() {
    const { id } = useParams();
    console.log("Issue ID:", id);
    const navigate = useNavigate();
    const [returnDate, setReturnDate] = useState("");
    const returnBook = async (e) => {
        e.preventDefault();
        await api.put(`/BookIssues/Return/${id}`, {
            returnDate
        });
        navigate("/bookissues");
    };

    return (
        <div className="container mt-4">
            <h3>Return Book</h3>
            <p>Issue ID : <strong>{id}</strong></p>
            <button type="button" onClick={() => navigate("/BookIssues")} style={{ marginBottom:"20px" }}>
                Back
            </button>
            <form onSubmit={returnBook}>
                <input
                    type="date"
                    className="form-control mb-3"
                    value={returnDate}
                    onChange={(e)=>setReturnDate(e.target.value)}
                />

                <button className="btn btn-success">
                    Return Book
                </button>
            </form>
        </div>
    );

}

export default ReturnBook;