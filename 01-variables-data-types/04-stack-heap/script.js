// Values are stored on the stack
const name = 'Jonathan';
const age = 24;

// Reference values are stored on the heap
const person = {
    name: 'Joe',
    age: 22,
}

let newName = name;

newName = 'Carlos'

// Declare newPerson object
let newPerson = person;
// Enter to name and modify it
newPerson.name = 'Joel';
// Enter to age and modify it
newPerson.age = '51';

// Outputs
console.log(name, newName);
console.log(person, newPerson);