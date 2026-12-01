import api from "./api";

export const getBooks = () => api.get("/Books");

export const getBookById = (id) =>
  api.get(`/Books/${id}`);

export const addBook = (bookData) =>
  api.post("/Books", bookData);

export const updateBook = (id, bookData) =>
  api.put(`/Books/${id}`, bookData);