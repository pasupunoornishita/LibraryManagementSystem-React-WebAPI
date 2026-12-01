import { Link } from "react-router-dom";

function Sidebar() {

    return (

        <div
            style={{
                width: "250px",
                background: "#132238",
                color: "white",
                minHeight: "100vh"
            }}
        >

            <h5
                className="text-center py-4"
            >
                LIBRARY MANAGEMENT
            </h5>

            <ul className="list-group rounded-0">

                <Link className="list-group-item" to="/dashboard">
                    🏠 Dashboard
                </Link>

                <Link className="list-group-item" to="/books">
                    📚 Books
                </Link>

                <Link className="list-group-item" to="/categories">
                    🏷️ Categories
                </Link>

                <Link className="list-group-item" to="/authors">
                    ✍ Authors
                </Link>

                <Link className="list-group-item" to="/publishers">
                    🏢 Publishers
                </Link>

                <Link className="list-group-item" to="/members">
                    👤 Members
                </Link>

                <Link className="list-group-item" to="/bookissues">
                    📖 Book Issues
                </Link>

                <Link className="list-group-item" to="/bookissues/issue">
                    ➕ Issue Book
                </Link>

                <Link className="list-group-item" to="/returnbooks">
                    ↩  Return Book
                </Link>

                <Link className="list-group-item" to="/reports">
                    📊  Reports
                </Link>

                <Link className="list-group-item" to="/reservations">
                    📅 Reservations
                </Link>

                <Link to="/fines" className="list-group-item">
                    💰 Fine Management
                </Link>
                
            </ul>

        </div>

    );

}

export default Sidebar;