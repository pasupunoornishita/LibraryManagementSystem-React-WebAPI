import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Link } from "react-router-dom";

function BookList() {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {
        const res = await api.get("/Books");
        setBooks(res.data);
    };

    const deleteBook = async (id) => {

        if (!window.confirm("Delete Book?"))
            return;

        await api.delete(`/Books/${id}`);

        loadBooks();
    };

    const filtered = books.filter(x =>
        x.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <button className="btn btn-secondary mb-3" onClick={() => navigate("/Dashboard")}>
                ← Back
            </button>

            <div className="d-flex justify-content-between">

                <input
                    className="form-control w-25"
                    placeholder="Search Book"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Link
                    className="btn btn-primary"
                    to="/books/add"
                >
                    Add Book
                </Link>

            </div>

            <table className="table table-bordered mt-3">

                <thead>

                    <tr>

                        <th>ISBN</th>

                        <th>Title</th>

                        <th>Price</th>

                        <th>Quantity</th>

                        <th>Available</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        filtered.map(book => (

                            <tr key={book.bookId}>

                                <td>{book.isbn}</td>

                                <td>{book.title}</td>

                                <td>{book.price}</td>

                                <td>{book.quantity}</td>

                                <td>{book.availableCopies}</td>

                                <td>

                                    <Link
                                        className="btn btn-warning btn-sm me-2"
                                        to={`/books/edit/${book.bookId}`}
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteBook(book.bookId)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default BookList;