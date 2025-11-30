const x = Math.floor(Math.random() * 100 + 1);

const y = Math.floor(Math.random() * 50 + 1);

// Sum
Sum = x + y;
const sumOutput = `${x} + ${y} = ${Sum}`;

// Less
Less = x - y;
const lessOutput = `${x} - ${y} = ${Less}`;

// Product
Product = x * y;
const productOutput = `${x} * ${y} = ${Product}`;

// Divide
Divide = x / y;
const divideOutput = `${x} / ${y} = ${Divide}`;

// Modulo
Modulo = x % y;
const moduloOutput = `${x} % ${y} = ${Modulo}`;

// Exponent
Exponent = x ** y;
const exponentOutput = `${x} ** ${y} = ${Exponent}`;

// All output
allOutput ={
    Sum: sumOutput,
    Less: lessOutput,
    Product: productOutput,
    Divide: divideOutput,
    Modulo: moduloOutput,
    Exponent: exponentOutput
} 

console.log(allOutput);