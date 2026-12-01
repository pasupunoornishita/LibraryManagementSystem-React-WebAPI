import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function FineList() {

    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const res = await api.get("/BookIssues/FineHistory");
        setIssues(res.data);
    };

    const payFine = async (id) => {

        if (!window.confirm("Pay this fine?"))
            return;

        await api.put(`/BookIssues/PayFine/${id}`);

        loadData();
    };

    const filtered = issues.filter(x =>
        x.book.title.toLowerCase().includes(search.toLowerCase()) ||
        x.member.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container mt-4">

            <button
                className="btn btn-secondary mb-3"
                onClick={() => navigate("/dashboard")}
            >
                ← Back
            </button>

            <input
                className="form-control w-25 mb-3"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Book</th>

                        <th>Member</th>

                        <th>Fine</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filtered.map(issue => (

                            <tr key={issue.issueId}>

                                <td>{issue.book.title}</td>

                                <td>{issue.member.fullName}</td>

                                <td>₹ {issue.fineAmount}</td>

                                <td>

                                    {

                                        issue.isFinePaid ?

                                        <span className="badge bg-success">

                                            Paid

                                        </span>

                                        :

                                        <span className="badge bg-danger">

                                            Unpaid

                                        </span>

                                    }

                                </td>

                                <td>

                                    {

                                        !issue.isFinePaid &&

                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={() => payFine(issue.issueId)}
                                        >
                                            Pay
                                        </button>

                                    }

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default FineList;