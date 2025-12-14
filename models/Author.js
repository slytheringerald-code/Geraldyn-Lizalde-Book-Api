const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/authors.json');

const getAll = () => {
    try {
        if (!fs.existsSync(dataPath)) {
            return [];
        }
        const jsonData = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(jsonData);
    } catch (error) {
        if (error instanceof SyntaxError) {
            console.error(`Error de Corrupción de Datos en ${dataPath}:`, error.message);
            throw new Error('El archivo de base de datos está corrupto. No se pueden leer los autores.');
        }
        throw error;
    }
};

const save = (data) => {
    const stringifyData = JSON.stringify(data, null, 2);
    fs.writeFileSync(dataPath, stringifyData);
};

class Author {
    static getAll() {
        return getAll();
    }

    static getById(id) {
        const authors = getAll();
        return authors.find(author => author.id === id);
    }

    static create(data) {
        const authors = getAll();
        const newAuthor = {
            id: uuidv4(),
            ...data
        };
        authors.push(newAuthor);
        save(authors);
        return newAuthor;
    }

    static update(id, data) {
        const authors = getAll();
        const index = authors.findIndex(author => author.id === id);

        if (index === -1) return null;

        const updatedAuthor = {
            ...authors[index],
            ...data
        };

        authors[index] = updatedAuthor;
        save(authors);
        return updatedAuthor;
    }

    static delete(id) {
        const authors = getAll();
        const filtered = authors.filter(author => author.id !== id);

        if (authors.length === filtered.length) return false;

        save(filtered);
        return true;
    }

    static search(query) {
        const authors = getAll();
        return authors.filter(author => {
            let matches = true;
            if (query.name) {
                matches = matches && author.name.toLowerCase().includes(query.name.toLowerCase());
            }
            if (query.nationality) {
                matches = matches && author.nationality.toLowerCase().includes(query.nationality.toLowerCase());
            }
            return matches;
        });
    }
}

module.exports = Author;
