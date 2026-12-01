import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddPublisher() {

    const [publisherName, setPublisherName] = useState("");
    const navigate = useNavigate();

    const savePublisher = async (e) => {

        e.preventDefault();

        await api.post("/Publishers", {
            publisherName
        });

        navigate("/publishers");
    };

    return (

        <div className="container mt-4">

            <h3>Add Publisher</h3>
            <button type="button" onClick={() => navigate("/Publishers")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={savePublisher}>

                <input
                    className="form-control mb-3"
                    placeholder="Publisher Name"
                    value={publisherName}
                    onChange={(e) => setPublisherName(e.target.value)}
                />

                <button className="btn btn-success">
                    Save
                </button>

            </form>

        </div>
    );
}

export default AddPublisher;