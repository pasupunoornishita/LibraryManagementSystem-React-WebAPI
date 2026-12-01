import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
}
from "chart.js";

import {
    Pie
}
from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function PieChart({ dashboard }) {

    const data = {

        labels: [

            "Available",

            "Issued",

            "Overdue"

        ],

        datasets: [

            {

                data: [

                    dashboard.availableBooks,

                    dashboard.booksIssued,

                    dashboard.overdueBooks

                ],

                backgroundColor: [
                    
                    "#198754",
                    
                    "#0d6efd",
                    
                    "#dc3545"

                ]

            }

        ]

    };

    return <Pie data={data} />;

}

export default PieChart;