const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);

console.log(sum);

const sum1 = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 10);

console.log(sum1);

// Using a for loop
const sum3 = () => {
    let accumulator = 0;
    for (const currentValue of numbers) {
        accumulator += currentValue;
    }
    return accumulator;
}

console.log(sum3);

const cart = [
    {id: 1, name: 'Product 1', price: 10},
    {id: 2, name: 'Product 2', price: 20},
    {id: 3, name: 'Product 3', price: 30},
]

const total = cart.reduce((accumulator, product) => accumulator + product.price, 0);

console.log(total);