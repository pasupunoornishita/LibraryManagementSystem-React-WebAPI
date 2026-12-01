function RecentMembers({ members = [] }) {

    return (

        <div className="card shadow">

            <div className="card-header">

                Recently Added Members

            </div>

            <div className="card-body">

                <table className="table">

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Phone</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            members.map(member=>

                                <tr key={member.memberId}>

                                    <td>{member.fullName}</td>

                                    <td>{member.email}</td>

                                    <td>{member.phone}</td>
                                    
                                    <td>
                                        
                                        {
                                            member.isActive ?

                                                <span className="badge bg-success">   
                                                    Active
                                                </span>

                                                :

                                                <span className="badge bg-danger">
                                                    Inactive
                                                </span>
                                        }

                                    </td>


                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default RecentMembers;