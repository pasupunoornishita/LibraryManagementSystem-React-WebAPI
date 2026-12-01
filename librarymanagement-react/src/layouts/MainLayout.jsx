import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout({ children }) {

    return (

        <div className="d-flex">

            <Sidebar />

            <div
                style={{
                    width: "100%",
                    background: "#f4f6f9",
                    minHeight: "100vh"
                }}
            >

                <Navbar />

                <div className="container-fluid mt-3">

                    {children}

                </div>

                <Footer />

            </div>

        </div>

    );

}

export default MainLayout;