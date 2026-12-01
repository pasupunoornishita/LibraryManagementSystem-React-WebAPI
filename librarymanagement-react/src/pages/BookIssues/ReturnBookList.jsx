import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function ReturnBookList() {

    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadIssuedBooks();
    }, []);

    const loadIssuedBooks = async () => {
        try {

            const response = await api.get("/BookIssues");

            // Only books that are NOT returned
            const issuedBooks = response.data.filter(x => !x.isReturned);

            setIssues(issuedBooks);

        }
        catch (error) {
            console.log(error);
        }
    };

    const filteredIssues = issues.filter(issue =>
        issue.book.title.toLowerCase().includes(search.toLowerCase()) ||
        issue.member.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Return Book</h2>

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Back
                </button>

            </div>

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search Book or Member..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Issue ID</th>

                        <th>Book</th>

                        <th>Member</th>

                        <th>Issue Date</th>

                        <th>Due Date</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filteredIssues.length === 0 ?

                            <tr>

                                <td
                                    colSpan="7"
                                    className="text-center"
                                >
                                    No Books Pending Return
                                </td>

                            </tr>

                            :

                            filteredIssues.map(issue => (

                                <tr key={issue.issueId}>

                                    <td>{issue.issueId}</td>

                                    <td>{issue.book.title}</td>

                                    <td>{issue.member.fullName}</td>

                                    <td>{issue.issueDate.substring(0,10)}</td>

                                    <td>{issue.dueDate.substring(0,10)}</td>

                                    <td>

                                        <span className="badge bg-warning">

                                            Issued

                                        </span>

                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={() =>
                                                navigate(`/bookissues/return/${issue.issueId}`)
                                            }
                                        >

                                            Return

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

export default ReturnBookList;