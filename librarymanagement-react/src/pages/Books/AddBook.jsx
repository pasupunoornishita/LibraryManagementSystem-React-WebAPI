import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AddBook() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [authors, setAuthors] = useState([]);
    const [publishers, setPublishers] = useState([]);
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
        loadDropdowns();
    }, []);
    
    const loadDropdowns = async () => {
        try {
            const categoriesRes = await api.get("/Categories");
            const authorsRes = await api.get("/Authors");
            const publishersRes = await api.get("/Publishers");

            setCategories(categoriesRes.data);
            setAuthors(authorsRes.data);
            setPublishers(publishersRes.data);
        }
        catch (error) {
            console.error("Error loading dropdowns:", error);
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
            await api.post("/Books", bookData);           
            alert("Book Added Successfully");
            navigate("/books");
        } 
        catch (error) {
            console.error(error);
            alert("Error adding book");
        }
    };
    
    return (
        <div>
            <h2>Add Book</h2>
            <button type="button" onClick={() => navigate("/Books")} style={{ marginBottom:"20px" }}>
                Back
            </button>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="isbn"
                    placeholder="ISBN"
                    onChange={handleChange}
                />
                
                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    onChange={handleChange}
                />
                
                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="shelfNumber"
                    placeholder="Shelf Number"
                    onChange={handleChange}
                />
                
                <select
                    name="categoryId"
                    value={bookData.categoryId}
                    onChange={handleChange}
                >                    
                    <option value="">
                        Select Category
                    </option>
                    {categories.map((category) => (
                        <option key={category.categoryId} value={category.categoryId}>
                            {category.categoryName}
                        </option>
                    ))}
                </select>

                <select
                    name="authorId"
                    value={bookData.authorId}
                    onChange={handleChange}
                >
                    <option value="">
                        Select Author
                    </option>
                    {authors.map((author) => (
                        <option key={author.authorId} value={author.authorId}>
                            {author.authorName}
                        </option>
                    ))}
                </select>

                <select
                    name="publisherId"
                    value={bookData.publisherId}
                    onChange={handleChange}
                >
                    <option value="">
                        Select Publisher
                    </option>
                    {publishers.map((publisher) => (
                        <option key={publisher.publisherId} value={publisher.publisherId}>
                            {publisher.publisherName}
                        </option>
                    ))}
                </select>
                           
                <button type="submit">
                    Save
                </button>
            </form>
        </div>
    );
}

export default AddBook;