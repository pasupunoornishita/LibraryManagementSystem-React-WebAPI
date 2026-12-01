import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function IssueBook() {

    const navigate = useNavigate();

    const [books, setBooks] = useState([]);

    const [members, setMembers] = useState([]);

    const [issue, setIssue] = useState({
        bookId: "",
        memberId: "",
        issueDate: "",
        dueDate: ""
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
        setIssue({
            ...issue,
            [e.target.name]: e.target.value
        });
    };

    const saveIssue = async (e) => {
        e.preventDefault();
        await api.post("/BookIssues/Issue", issue);
        navigate("/bookissues");
    };

    return (
        <div className="container mt-4">
            <h3>Issue Book</h3>
            <button type="button" onClick={() => navigate("/BookIssues")} style={{ marginBottom:"20px" }}>
                Back
            </button>
            <form onSubmit={saveIssue}>
                <select
                    name="bookId"
                    className="form-select mb-3"
                    onChange={handleChange}
                >
                    <option value="">Select Book</option>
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
                >
                    <option>Select Member</option>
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
                    name="issueDate"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="dueDate"
                    className="form-control mb-3"
                    onChange={handleChange}
                />

                <button className="btn btn-primary">
                    Issue Book
                </button>
            </form>
        </div>
    );

}

export default IssueBook;