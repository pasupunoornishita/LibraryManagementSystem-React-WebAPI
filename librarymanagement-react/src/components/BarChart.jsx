import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
}
from "chart.js";

import {
    Bar
}
from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

function BarChart({ dashboard }) {

    const data = {

        labels: [

            "Issued",

            "Returned"

        ],

        datasets: [

            {

                label: "Books",

                data: [

                    dashboard.booksIssued,

                    dashboard.returnedBooks

                ],

                backgroundColor: [
                    
                    "#0d6efd",
                    
                    "#198754"

                ]

            }

        ]

    };

    return <Bar data={data} />;

}

export default BarChart;