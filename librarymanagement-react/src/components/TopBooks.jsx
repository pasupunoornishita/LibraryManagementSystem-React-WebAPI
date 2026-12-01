function TopBooks({ books = [] }) {

    return (

        <div className="card shadow">

            <div className="card-header">

                Top Borrowed Books

            </div>

            <div className="card-body">

                <table className="table">

                    <thead>

                        <tr>

                            <th>Book</th>

                            <th>Times Issued</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            books.map((book,index)=>

                                <tr key={index}>

                                    <td>{book.title}</td>

                                    <td>{book.totalIssued}</td>

                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default TopBooks;