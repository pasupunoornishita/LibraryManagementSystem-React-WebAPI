function RecentActivity({ issues = [] }) {

    return (

        <div className="card shadow">

            <div className="card-header">

                Recent Activity

            </div>

            <div className="card-body">

                <table className="table">

                    <thead>

                        <tr>

                            <th>Book</th>

                            <th>Member</th>

                            <th>Issue Date</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            (issues ?? []).map((item,index)=>

                                <tr key={index}>

                                    <td>{item.bookTitle}</td>

                                    <td>{item.memberName}</td>

                                    <td>{new Date(item.issueDate).toLocaleDateString()}</td>

                                    <td>{item.status}</td>

                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default RecentActivity;