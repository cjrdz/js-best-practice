let x;

// Array Literal
const numbers = [1, 2, 3, 4, 5, 6, 7];

console.log(numbers);

// Array Constructor
const fruits = new Array('apple', 'banana', 'orange');

console.log(fruits);

x = numbers[0];

x = numbers[1] + numbers[2];

x = `My favorite fruit is an ${fruits[0]}`;

x = numbers.length;

fruits[1] = 'Watermelon'

// fruits.length = 1;

fruits[3] = 'strawberry';

fruits[fruits.length] = 'blueberry';
fruits[fruits.length] = 'peach';

x = fruits;

console.log(x);