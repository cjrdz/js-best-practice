let x;

const fruits = ['apple', 'banana', 'orange'];
const berries = ['strawberry', 'blueberry', 'raspberry'];

// fruits.push(berries);

// x = fruits[3][0];

const allFruits = [fruits, berries];

x = allFruits[0],[1];

// Concat method
x = fruits.concat(berries);

// Spread operator ...
x = [...fruits, ...berries];

// Flatten Arrays
const arr = [1, 2, [3, 4, [5, 6], 7]];

x = arr.flat();

// Static methods on Array Objects
x = Array.isArray(fruits);

// Array from
x = Array.from('1234');

// Array of
const a = 1;
const b = 2;
const c = 3;
const d = 4;

x = Array.of(a, b, c, d);

console.log(x);