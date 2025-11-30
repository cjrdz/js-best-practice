// step 1
const library = [
    {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        status: {
            own: true,
            reading: true,
            read: true,
        }
    },
    {
        title: 'Do not make me think',
        author: 'Steve Krug',
        status: {
            own: true,
            reading: true,
            read: true,
        }
    },
    {
        title: 'Refactoring',
        author: 'Kent Beck',
        status: {
            own: true,
            reading: true,
            read: true,
        }
    },
];
// step 2
library[0].status.reading = true;
library[1].status.reading = true;
library[2].status.reading = true;

console.log(library);

// step 3
const { title: firstBook } = library[0];

console.log(firstBook);

// step 4
const libraryJson = JSON.stringify(library);

console.log(libraryJson);