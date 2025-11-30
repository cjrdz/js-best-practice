
const firstName = 'Jonathan';
const lastName = 'Rdz';
const age = 24;

const person = {
    firstName,
    lastName,
    age,
};

console.log(person.age)

// Destructuring
const todo = {
    id: 1,
    title: 'Learn JavaScript',
    frameWork: {
        name: 'React',
    },
};
// We use curly braces for objects
const { id, title, frameWork: { name } } = todo;

console.log(name);

// Destructure arrays
const numbers = [1, 2, 3, 4, 5];
// We use brackets in arrays
const [first, second, ...rest] = numbers;

console.log(first, second, rest);