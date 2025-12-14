const Author = require('./models/Author');
const Publisher = require('./models/Publisher');

console.log('--- Verifying Models ---');

// Verify Authors
console.log('\nTesting Author Model:');
const authors = Author.getAll();
console.log('Initial Authors:', authors.length);

const newAuthor = Author.create({ name: 'Verification Author', nationality: 'Testland' });
console.log('Created Author:', newAuthor);

const updatedAuthor = Author.update(newAuthor.id, { nationality: 'UpdatedLand' });
console.log('Updated Author:', updatedAuthor);

const deletedAuthor = Author.delete(newAuthor.id);
console.log('Deleted Author:', deletedAuthor);


// Verify Publishers
console.log('\nTesting Publisher Model:');
const publishers = Publisher.getAll();
console.log('Initial Publishers:', publishers.length);

const newPublisher = Publisher.create({ name: 'Verification Pub', country: 'TestCountry' });
console.log('Created Publisher:', newPublisher);

const deletedPub = Publisher.delete(newPublisher.id);
console.log('Deleted Publisher:', deletedPub);

console.log('\n--- Verification Complete ---');
