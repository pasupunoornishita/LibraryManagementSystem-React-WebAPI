import { useEffect, useState } from "react";
import api from "../services/api";

import MainLayout from "../layouts/MainLayout";
import DashboardCards from "../components/DashboardCards";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";

import RecentActivity from "../components/RecentActivity";
import TopBooks from "../components/TopBooks";
import RecentMembers from "../components/RecentMembers";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        loadDashboard();

        const interval = setInterval(() => {
            loadDashboard();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const loadDashboard = async () => {
        try {
            const res = await api.get("/Dashboard/Details");
            setErrorMessage("");
            setDashboard(res.data);
        } catch (error) {
            console.log(error);
            const status = error.response?.status;
            const role = localStorage.getItem("role") || "unknown";
            setErrorMessage(
                `API failed${status ? ` (HTTP ${status})` : ""}. Role: ${role}. Restart API, logout, and login again.`
            );
            setDashboard({
                statistics: null,
                recentIssues: [],
                topBooks: [],
                recentMembers: [],
                _error: true,
            });
        }
    };

    if (!dashboard) {
        return (
            <div className="text-center mt-5">
                Loading...
            </div>
        );
    }

    if (dashboard._error || !dashboard.statistics) {
        return (
            <MainLayout>
                <div className="alert alert-danger mt-4">
                    {errorMessage ||
                        "Unable to load dashboard. Restart API & frontend, then login again."}
                </div>
            </MainLayout>
        );
    }

    return (

        <MainLayout>

            <DashboardCards dashboard={dashboard.statistics} />

            <div className="row mt-4">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-header">
                            Books Overview
                        </div>

                        <div className="card-body">

                            <PieChart dashboard={dashboard.statistics} />

                        </div>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-header">
                            Issue & Return
                        </div>

                        <div className="card-body">

                            <BarChart dashboard={dashboard.statistics} />

                        </div>

                    </div>

                </div>

            </div>

            <div className="row mt-4">

                <div className="col-md-6">

                    <RecentActivity
                        issues={dashboard.recentIssues}
                    />

                </div>

                <div className="col-md-6">

                    <TopBooks
                        books={dashboard.topBooks}
                    />

                </div>

            </div>

            <div className="row mt-4">

                <div className="col-md-12">

                    <RecentMembers
                        members={dashboard.recentMembers}
                    />

                </div>

            </div>

        </MainLayout>

    );

}

export default Dashboard;