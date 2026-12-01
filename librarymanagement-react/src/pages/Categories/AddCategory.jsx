import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddCategory() {

    const navigate = useNavigate();

    const [categoryName, setCategoryName] = useState("");

    const saveCategory = async (e) => {

        e.preventDefault();

        await api.post("/Categories", {
            categoryName
        });

        navigate("/categories");
    };

    return (

        <div className="container mt-4">

            <h3>Add Category</h3>
            <button type="button" onClick={() => navigate("/Categories")} style={{ marginBottom:"20px" }}>
                Back
            </button>

            <form onSubmit={saveCategory}>

                <input
                    className="form-control mb-3"
                    placeholder="Category Name"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                />

                <button className="btn btn-success">
                    Save
                </button>

            </form>

        </div>
    );
}

export default AddCategory;