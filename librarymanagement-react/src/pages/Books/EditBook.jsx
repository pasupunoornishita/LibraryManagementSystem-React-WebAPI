import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function EditBook() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [bookData, setBookData] = useState({
        isbn: "",
        title: "",
        price: "",
        quantity: "",
        shelfNumber: "",
        categoryId: "",
        authorId: "",
        publisherId: ""
    });
    
    useEffect(() => {
        loadBook();
    }, []);
    
    const loadBook = async () => {
        try 
        {
            const response = await api.get(`/Books/${id}`);
            setBookData(response.data);
        } 
        catch (error) {
            console.error(error);
        }
    };
    
    const handleChange = (e) => {
        setBookData({
            ...bookData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(
                `/Books/${id}`,
                bookData
            );
            alert("Book Updated Successfully");
            navigate("/books");
        } 
        catch (error) {
            console.error(error);
            alert("Error updating book");
        }
    };
    
    return (
        <div>
            <h2>Edit Book</h2>
            <button type="button" onClick={() => navigate("/Books")} style={{ marginBottom:"20px" }}>
                Back
            </button>
            <form onSubmit={handleSubmit}>
                <input
                    value={bookData.isbn}
                    name="isbn"
                    onChange={handleChange}
                />

                <input
                    value={bookData.title}
                    name="title"
                    onChange={handleChange}
                />

                <input
                    value={bookData.price}
                    name="price"
                    onChange={handleChange}
                />

                <input
                    value={bookData.quantity}
                    name="quantity"
                    onChange={handleChange}
                />

                <input
                    value={bookData.shelfNumber}
                    name="shelfNumber"
                    onChange={handleChange}
                />
                
                <button type="submit">
                    Update
                </button>
            </form>
        </div>
    );
}

export default EditBook;