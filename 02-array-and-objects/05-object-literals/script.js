// Objects Literals

const person = {
    name: 'Jonathan Rdz',
    age: 24,
    isAdmin: true,
    address: {
        street: '123 main st',
        city: 'Moscow',
        Country:'Russia'
    },
    hobbies: ['Sports', 'Hiking', 'Playing VideGames']
}

x = person.name;
x = person['age'];
x = person.address.street;
x = person.hobbies[0];

person.name = 'Carlos Rdz';
person['isAdmin'] = false;

delete person.age;

person.hasChildren = false;

person.greet = function () {
    console.log(`Hello my name is ${this.name}`);
};

person.greet();

x = person;

console.log(person);