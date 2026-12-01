import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import api from "../services/api";
import { ToastContainer, toast } from "react-toastify";
import library from "../assets/library.jpg";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const existingToken = localStorage.getItem("token");
    if (existingToken) {
        return <Navigate to="/dashboard" replace />;
    }

    const login = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post("/Auth/Login", {
                email,
                password,
            });

            const data = response.data;
            const token = data.token || data.Token;
            const username = data.username || data.Username;
            const role = data.role || data.Role;

            if (!token) {
                toast.error("Login succeeded but no token was returned");
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("username", username || "");
            localStorage.setItem("role", role || "");

            toast.success("Login Successful");
            navigate("/dashboard", { replace: true });
        } catch {
            toast.error("Invalid Email or Password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="left-panel">
                <img src={library} alt="Library" />
            </div>

            <div className="right-panel">
                <h2>LIBRARY MANAGEMENT SYSTEM</h2>
                <p>Please sign in to your account</p>

                <form onSubmit={login}>
                    <input
                        className="form-control mb-3"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>

            <ToastContainer />
        </div>
    );
}

export default Login;
