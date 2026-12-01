import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditPublisher() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [publisherName, setPublisherName] = useState("");

    useEffect(() => {
        loadPublisher();
    }, []);

    const loadPublisher = async () => {
        const res = await api.get(`/Publishers/${id}`);
        setPublisherName(res.data.publisherName);
    };

    const updatePublisher = async (e) => {

        e.preventDefault();

        await api.put(`/Publishers/${id}`, {
            publisherName
        });

        navigate("/publishers");
    };

    return (

        <div className="container mt-4">

            <h3>Edit Publisher</h3>
            <button type="button" onClick={() => navigate("/Publishers")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={updatePublisher}>

                <input
                    className="form-control mb-3"
                    value={publisherName}
                    onChange={(e) => setPublisherName(e.target.value)}
                />

                <button className="btn btn-primary">
                    Update
                </button>

            </form>

        </div>
    );
}

export default EditPublisher;