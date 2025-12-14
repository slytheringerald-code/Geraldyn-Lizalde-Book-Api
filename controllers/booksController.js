const Book = require('../models/Book');
const view = require('../views/responseView');

const getAllBooks = (req, res) => {
    try {
        const books = Book.getAll();
        view.success(res, books);
    } catch (error) {
        view.error(res, error.message);
    }
};

const getBookById = (req, res) => {
    try {
        const book = Book.getById(req.params.id);
        if (!book) {
            return view.error(res, 'Libro no encontrado', 404);
        }
        view.success(res, book);
    } catch (error) {
        view.error(res, error.message);
    }
};

const createBook = (req, res) => {
    try {
        const { title, author, year, genre } = req.body;
        if (!title || !author || !year) {
            return view.error(res, 'Faltan campos obligatorios', 400);
        }
        const newBook = Book.create({ title, author, year, genre });
        view.success(res, newBook, 201);
    } catch (error) {
        view.error(res, error.message);
    }
};

const updateBook = (req, res) => {
    try {
        const updatedBook = Book.update(req.params.id, req.body);
        if (!updatedBook) {
            return view.error(res, 'Libro no encontrado', 404);
        }
        view.success(res, updatedBook);
    } catch (error) {
        view.error(res, error.message);
    }
};

const deleteBook = (req, res) => {
    try {
        const isDeleted = Book.delete(req.params.id);
        if (!isDeleted) {
            return view.error(res, 'Libro no encontrado', 404);
        }
        view.success(res, { message: 'Libro eliminado exitosamente' });
    } catch (error) {
        view.error(res, error.message);
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
