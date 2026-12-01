import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");

    };

    return (

        <nav className="navbar navbar-dark bg-dark px-4">

            <h4 className="text-white mb-0">
                📚 Library Management System
            </h4>

            <div className="d-flex align-items-center">

                <span className="text-white me-3">

                    Welcome,
                    {" "}
                    {localStorage.getItem("username")}

                </span>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;