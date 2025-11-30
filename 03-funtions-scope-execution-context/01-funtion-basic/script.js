// First function
function sayHello(){
    console.log('Hello World');
}

sayHello();

// Declaring or defining a function
function add(num1, num2){
    console.log(num1+num2);
}

// Calling a function
add(1, 2);

function subtract(num1, num2){
    return num1-num2;
}

const result = subtract(10, 2);

console.log(result, subtract(10, 5));