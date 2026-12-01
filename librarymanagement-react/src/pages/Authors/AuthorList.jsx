import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";

function AuthorList() {
    const navigate = useNavigate();
    const [authors, setAuthors] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadAuthors();
    }, []);

    const loadAuthors = async () => {
        const res = await api.get("/Authors");
        const sorted = res.data.sort(
            (a, b) => a.authorId - b.authorId
        );
        setAuthors(sorted);
    };

    const deleteAuthor = async (id) => {
        if (!window.confirm("Delete this author?"))
            return;

        await api.delete(`/Authors/${id}`);
        loadAuthors();
    };

    const filtered = authors.filter(author =>
        author.authorName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>

            <div className="d-flex justify-content-between mb-3">

                <input
                    className="form-control w-25"
                    placeholder="Search Author"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Link
                    to="/authors/add"
                    className="btn btn-primary"
                >
                    Add Author
                </Link>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Author Name</th>
                        <th width="180">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {filtered.map(author => (

                        <tr key={author.authorId}>

                            <td>{author.authorId}</td>

                            <td>{author.authorName}</td>

                            <td>

                                <Link
                                    className="btn btn-warning btn-sm me-2"
                                    to={`/authors/edit/${author.authorId}`}
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteAuthor(author.authorId)}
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

export default AuthorList;