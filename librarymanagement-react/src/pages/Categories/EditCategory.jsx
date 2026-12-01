import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditCategory() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [categoryName, setCategoryName] = useState("");

    useEffect(() => {
        loadCategory();
    }, []);

    const loadCategory = async () => {
        const res = await api.get(`/Categories/${id}`);
        setCategoryName(res.data.categoryName);
    };

    const updateCategory = async (e) => {

        e.preventDefault();

        await api.put(`/Categories/${id}`, {
            categoryName
        });

        navigate("/categories");
    };

    return (

        <div className="container mt-4">

            <h3>Edit Category</h3>
            <button type="button" onClick={() => navigate("/Categories")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={updateCategory}>

                <input
                    className="form-control mb-3"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                />

                <button className="btn btn-primary">
                    Update
                </button>

            </form>

        </div>
    );
}

export default EditCategory;