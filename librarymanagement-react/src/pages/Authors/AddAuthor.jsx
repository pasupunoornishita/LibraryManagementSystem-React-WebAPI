import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddAuthor() {

    const [authorName, setAuthorName] = useState("");
    const navigate = useNavigate();

    const saveAuthor = async (e) => {

        e.preventDefault();

        await api.post("/Authors", {
            authorName
        });

        navigate("/authors");
    };

    return (

        <div className="container mt-4">

            <h3>Add Author</h3>
            <button type="button" onClick={() => navigate("/Authors")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={saveAuthor}>

                <input
                    className="form-control mb-3"
                    placeholder="Author Name"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                />

                <button className="btn btn-success">
                    Save
                </button>

            </form>

        </div>
    );
}

export default AddAuthor;