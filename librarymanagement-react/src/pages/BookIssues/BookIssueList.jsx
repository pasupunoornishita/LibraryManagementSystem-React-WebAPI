import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";

function BookIssueList() {
    const navigate = useNavigate();
    const [issues, setIssues] = useState([]);
    const [search, setSearch] = useState("");
    useEffect(() => {
        loadIssues();
    }, []);

    const loadIssues = async () => {
        const res = await api.get("/BookIssues");
        setIssues(res.data);
    };

    const filtered = issues.filter(issue =>
        issue.book.title.toLowerCase().includes(search.toLowerCase()) ||
        issue.member.fullName.toLowerCase().includes(search.toLowerCase())
    );
    console.log(issues);

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>
            <div className="d-flex justify-content-between mb-3">
                <input
                    className="form-control w-25"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <table className="table table-bordered table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Book</th>
                        <th>Member</th>
                        <th>Issue Date</th>
                        <th>Due Date</th>
                        <th>Status</th>
                        <th>Fine</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        filtered.map(issue => {
                            console.log("IssueId:", issue.issueId);
                                return (
                                    <tr key={issue.issueId}>
                                        <td>{issue.book.title}</td>
                                        <td>{issue.member.fullName}</td>
                                        <td>{issue.issueDate.substring(0,10)}</td>
                                        <td>{issue.dueDate.substring(0,10)}</td>
                                        <td>
                                            <span
                                                className={
                                                    issue.isReturned
                                                    ?
                                                    "badge bg-success"
                                                    :
                                                    "badge bg-warning"
                                                }
                                            >
                                                {issue.status}
                                            </span>
                                        </td>
                                        <td>
                                            ₹ {issue.fineAmount}
                                        </td>
                                        <td>
                                            {
                                                !issue.isReturned &&
                                                    <Link
                                                        to={`/bookissues/return/${issue.issueId}`}
                                                        className="btn btn-success btn-sm"
                                                        onClick={() => console.log("Clicked:", issue.issueId)}
                                                    >
                                                        Return
                                                    </Link>
                                            }
                                        </td>
                                    </tr>
                                )
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}

export default BookIssueList;