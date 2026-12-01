import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditAuthor() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [authorName, setAuthorName] = useState("");

    useEffect(() => {
        loadAuthor();
    }, []);

    const loadAuthor = async () => {
        const res = await api.get(`/Authors/${id}`);
        setAuthorName(res.data.authorName);
    };

    const updateAuthor = async (e) => {

        e.preventDefault();

        await api.put(`/Authors/${id}`, {
            authorName
        });

        navigate("/authors");
    };

    return (

        <div className="container mt-4">

            <h3>Edit Author</h3>
            <button type="button" onClick={() => navigate("/Authors")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={updateAuthor}>

                <input
                    className="form-control mb-3"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                />

                <button className="btn btn-primary">
                    Update
                </button>

            </form>

        </div>
    );
}

export default EditAuthor;