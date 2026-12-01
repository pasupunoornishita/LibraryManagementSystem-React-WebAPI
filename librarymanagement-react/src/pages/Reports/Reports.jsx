import { useEffect, useState } from "react";
import api from "../../services/api";
import MainLayout from "../../layouts/MainLayout";

function Reports() {

    const [summary, setSummary] = useState(null);
    const [monthly, setMonthly] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {

        try {

            const summaryRes = await api.get("/Reports/Summary");

            const monthlyRes = await api.get("/Reports/Monthly");

            setSummary(summaryRes.data);

            setMonthly(monthlyRes.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!summary) {

        return <div className="text-center mt-5">Loading...</div>;

    }

    return (

        <MainLayout>

            <h2 className="mb-4">

                Reports

            </h2>

            <div className="row">

                <div className="col-md-2">

                    <div className="card border-primary shadow">

                        <div className="card-body">

                            <h6>📚 Total Books</h6>

                            <h3>{summary.totalBooks}</h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-2">

                    <div className="card border-success shadow">

                        <div className="card-body">

                            <h6>👥 Members</h6>

                            <h3>{summary.totalMembers}</h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-2">

                    <div className="card border-warning shadow">

                        <div className="card-body">

                            <h6>➕ Issued</h6>

                            <h3>{summary.issuedBooks}</h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-2">

                    <div className="card border-info shadow">

                        <div className="card-body">

                            <h6>↩ Returned</h6>

                            <h3>{summary.returnedBooks}</h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-2">

                    <div className="card border-danger shadow">

                        <div className="card-body">

                            <h6>⚠ Overdue</h6>

                            <h3>{summary.overdueBooks}</h3>

                        </div>

                    </div>

                </div>

                <div className="col-md-2">

                    <div className="card border-dark shadow">

                        <div className="card-body">

                            <h6>💰 Fine</h6>

                            <h3>₹{summary.fineCollected}</h3>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow mt-4">

                <div className="card-header">

                    Monthly Issue Report

                </div>

                <div className="card-body">

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">

                            <tr>

                                <th>Month</th>

                                <th>Total Issues</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                monthly.map((item, index) => (

                                    <tr key={index}>

                                        <td>{item.month}</td>

                                        <td>{item.totalIssues}</td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>

    );

}

export default Reports;