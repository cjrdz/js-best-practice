// function add(a, b){
//     return a + b;
// };

// Arrow function syntax
const add = (a, b) => {
    return a + b;
};

// Short return with -
const subtract = (a, b) => a - b;

// Can leave off with a single param without ()
const double = a => a * 2;

// Return an object
const createObj = () => ({
    name: 'Jonathan',
});

const numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(n){
    console.log(n);
});

numbers.forEach(n => console.log(n));

console.log(add(1, 2));
console.log(subtract(10, 2));
console.log(double(10));
console.log(createObj());