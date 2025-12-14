const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/publishers.json');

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
            throw new Error('El archivo de base de datos está corrupto. No se pueden leer las editoriales.');
        }
        throw error;
    }
};

const save = (data) => {
    const stringifyData = JSON.stringify(data, null, 2);
    fs.writeFileSync(dataPath, stringifyData);
};

class Publisher {
    static getAll() {
        return getAll();
    }

    static getById(id) {
        const publishers = getAll();
        return publishers.find(publisher => publisher.id === id);
    }

    static create(data) {
        const publishers = getAll();
        const newPublisher = {
            id: uuidv4(),
            ...data
        };
        publishers.push(newPublisher);
        save(publishers);
        return newPublisher;
    }

    static update(id, data) {
        const publishers = getAll();
        const index = publishers.findIndex(publisher => publisher.id === id);

        if (index === -1) return null;

        const updatedPublisher = {
            ...publishers[index],
            ...data
        };

        publishers[index] = updatedPublisher;
        save(publishers);
        return updatedPublisher;
    }

    static delete(id) {
        const publishers = getAll();
        const filtered = publishers.filter(publisher => publisher.id !== id);

        if (publishers.length === filtered.length) return false;

        save(filtered);
        return true;
    }
}

module.exports = Publisher;
