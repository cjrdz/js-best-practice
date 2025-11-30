let x;

// Create the array
const arr = [1, 2, 3, 4, 5, 6, 7];

arr.push(8);

arr.pop();

arr.unshift(9);

arr.shift();

arr.reverse();

x = arr.includes(7);

x = arr.indexOf(7);
// slice does not change the array
x = arr.slice(0, 3);
// splice does change the array, because it does delete the rest
// x = arr.splice(0, 3);
// Take out once out of the array
// x = arr.splice(3, 1);

// ChartAt only works with String
x = arr.splice(0, 4).reverse().toString().charAt(0);

console.log(x);