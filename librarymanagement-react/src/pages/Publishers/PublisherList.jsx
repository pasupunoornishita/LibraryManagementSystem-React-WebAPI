import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";

function PublisherList() {
    const navigate = useNavigate();
    const [publishers, setPublishers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadPublishers();
    }, []);

    const loadPublishers = async () => {
        const res = await api.get("/Publishers");
        const sorted = res.data.sort(
            (a, b) => a.publisherId - b.publisherId
        );
        setPublishers(sorted);
    };

    const deletePublisher = async (id) => {
        if (!window.confirm("Delete this publisher?"))
            return;
        await api.delete(`/Publishers/${id}`);
        loadPublishers();
    };

    const filtered = publishers.filter(p =>
        p.publisherName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>

            <div className="d-flex justify-content-between mb-3">

                <input
                    className="form-control w-25"
                    placeholder="Search Publisher"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Link
                    to="/publishers/add"
                    className="btn btn-primary"
                >
                    Add Publisher
                </Link>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Publisher Name</th>
                        <th width="180">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {filtered.map(publisher => (

                        <tr key={publisher.publisherId}>

                            <td>{publisher.publisherId}</td>

                            <td>{publisher.publisherName}</td>

                            <td>

                                <Link
                                    className="btn btn-warning btn-sm me-2"
                                    to={`/publishers/edit/${publisher.publisherId}`}
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deletePublisher(publisher.publisherId)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default PublisherList;