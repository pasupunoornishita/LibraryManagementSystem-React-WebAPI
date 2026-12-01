import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";

function CategoryList() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        const res = await api.get("/Categories");
        const sorted = res.data.sort(
            (a, b) => a.categoryId - b.categoryId
        );
        setCategories(sorted);
    };

    const deleteCategory = async (id) => {

        if (!window.confirm("Delete this category?"))
            return;

        await api.delete(`/Categories/${id}`);
        loadCategories();
    };

    const filtered = categories.filter(category =>
        category.categoryName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>

            <div className="d-flex justify-content-between mb-3">

                <input
                    className="form-control w-25"
                    placeholder="Search Category"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Link
                    to="/categories/add"
                    className="btn btn-primary"
                >
                    Add Category
                </Link>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Category Name</th>
                        <th width="180">Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {filtered.map(category => (

                        <tr key={category.categoryId}>

                            <td>{category.categoryId}</td>

                            <td>{category.categoryName}</td>

                            <td>

                                <Link
                                    to={`/categories/edit/${category.categoryId}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteCategory(category.categoryId)}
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

export default CategoryList;