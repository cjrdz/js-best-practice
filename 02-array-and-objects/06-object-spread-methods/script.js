let x;

const todo = new Object();

todo.id = 1;
todo.name = 'Jonathan';
todo.task = 'Learn More';
todo.completed = false;

x = todo;

const person = {
    address: {
        street: '123 main st',
        city: 'Moscow',
        Country: 'Russia',
        coords: {
            lat: 55.7558,
            lng: 37.6173
        },
    },
};

x = person.address.coords.lat;

const obj1 = {a:1, b:2, c:3, d:4};
const obj2 = {c:5, d:6, e:7, f:8};

// Both methods do the same
const obj3 = {...obj1, ...obj2};
const obj4 = Object.assign({}, obj1, obj2);

const todo1 = [
    {id:1, action:'do your homework'},
    {id:2, action:'go to the gym'},
    {id:3, action:'eat breakfast'}
]

x = todo1[0];

x = Object.keys(todo);

// This is how to get the length from an obj
x = Object.keys(todo).length;

// This how to get the values
x = Object.values(todo);

// This how to get the entries
x = Object.entries(todo);

// This how to get Boolean
// x = todo.hasOwnProperty('name');

console.log(x);