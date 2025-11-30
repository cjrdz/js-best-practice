const people = [
    {
        firstName: 'John',
        lastName: 'Doe',
        email:'john@doe.com',
        phone:'111-555-5555',
        age: 9
    },
    {
        firstName: 'Jane',
        lastName: 'Doe',
        email:'jane@doe.com',
        phone:'222-555-5555',
        age: 30
    },
    {
        firstName: 'Bob',
        lastName: 'Constructor',
        email:'bob@constructor.com',
        phone:'333-555-5555',
        age: 50
    },
    {
        firstName: 'Alice',
        lastName: 'Alison',
        email:'alice@alison.com',
        phone:'444-555-5555',
        age: 15
    },
    {
        firstName: 'Jen',
        lastName: 'Jones',
        email:'jen@jones.com',
        phone:'555-555-5555',
        age: 25
    },
    {
        firstName: 'Jill',
        lastName: 'Jones',
        email:'jill@jones.com',
        phone:'666-555-5555',
        age: 27
    },
    {
        firstName: 'Jack',
        lastName: 'Jackson',
        email:'jack@jackson.com',
        phone:'777-555-5555',
        age: 45
    },
    {
        firstName: 'Jill',
        lastName: 'Jackson',
        email:'jill@jackson.com',
        phone:'888-555-5555',
        age: 32
    },
    {
        firstName: 'Jill',
        lastName: 'Smith',
        email:'jill@smith.com',
        phone:'999-555-5555',
        age: 18
    },
    {
        firstName: 'James',
        lastName: 'Smith',
        email:'james@smith.com',
        phone:'1010-555-5555',
        age: 20
    }
];

// ^First Challenge
const youngPeople = people
.filter(person => person.age <= 25)
.map((person) => ({name: person.firstName +' ' + person.lastName, age: person.age}));

console.log(youngPeople);

// ^Second Challenge
const numbers = [1, -2, 3, -4, 5, -6, 7, -8, 9, -10];

const positiveSum = numbers 
    .filter(number => number > 0)
    // .reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(positiveSum);

// ^Third Challenge
const words = ['apple', 'banana', 'orange', 'pineapple', 'grape', 'kiwi'];

const cwords = words.map((word)=>{
    return word[0].toUpperCase() + word.slice(1);
});

console.log(cwords);