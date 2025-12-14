/**
 * Book Model
 * Handles CRUD operations for Books using local JSON file persistence.
 * Implements robust error handling for data integrity.
 */
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/books.json');

const getBooksData = () => {
    try {
        if (!fs.existsSync(dataPath)) {
            return [];
        }
        const jsonData = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(jsonData);
    } catch (error) {
        if (error instanceof SyntaxError) {
            console.error(`Error de Corrupción de Datos en ${dataPath}:`, error.message);
            throw new Error('El archivo de base de datos está corrupto. No se pueden leer los libros.');
        }
        throw error;
    }
};

const saveBooksData = (data) => {
    const stringifyData = JSON.stringify(data, null, 2);
    fs.writeFileSync(dataPath, stringifyData);
};

class Book {
    static getAll() {
        return getBooksData();
    }

    static getById(id) {
        const books = getBooksData();
        return books.find(book => book.id === id);
    }

    static create(bookData) {
        const books = getBooksData();
        const newBook = {
            id: uuidv4(),
            ...bookData,
            createdAt: new Date().toISOString()
        };
        books.push(newBook);
        saveBooksData(books);
        return newBook;
    }

    static update(id, bookData) {
        const books = getBooksData();
        const index = books.findIndex(book => book.id === id);

        if (index === -1) return null;

        const updatedBook = {
            ...books[index],
            ...bookData
        };

        books[index] = updatedBook;
        saveBooksData(books);
        return updatedBook;
    }

    static delete(id) {
        const books = getBooksData();
        const filteredBooks = books.filter(book => book.id !== id);

        if (books.length === filteredBooks.length) return false;

        saveBooksData(filteredBooks);
        return true;
    }
}

module.exports = Book;
