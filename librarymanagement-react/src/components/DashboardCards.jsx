function DashboardCards({ dashboard }) {

    if (!dashboard) {
        return <h2>Dashboard data is undefined</h2>;
    }

    const cards = [

        {
            title: "📚 Total Books",
            value: dashboard.totalBooks,
            color: "primary"
        },

        {
            title: "👥 Members",
            value: dashboard.totalMembers,
            color: "success"
        },

        {
            title: "📖 Books Issued",
            value: dashboard.booksIssued,
            color: "warning"
        },

        {
            title: "✅ Available Books",
            value: dashboard.availableBooks,
            color: "info"
        },

        {
            title: "⚠ Overdue",
            value: dashboard.overdueBooks,
            color: "danger"
        },

        {
            title: "💰 Fine Collected",
            value: dashboard.totalFineCollected,
            color: "dark"
        }

    ];

    return (

        <div className="row">

            {
                cards.map((card, index) => (

                    <div
                        key={index}
                        className="col-md-2"
                    >

                        <div className={`card border-${card.color} shadow`}>

                            <div className="card-body">

                                <h6>{card.title}</h6>

                                <h3>{card.value}</h3>

                            </div>

                        </div>

                    </div>

                ))
            }

        </div>

    );

}

export default DashboardCards;