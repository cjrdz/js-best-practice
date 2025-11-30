// Type of var
// var, let, const

// let can be modify
// const can't be modify
// var can't be modify

let firstName = 'Carlos';
let lastName = 'Rodriguez';

console.log(firstName, lastName);

var age = 23;

console.log(age);

// re-assigning a var
age = 24;

console.log(age);

let score;

score = 1;

console.log(score);
if (true) {
    score = score + 1;
}

console.log(score);

const x = 100;

const array = [1, 2, 3, 4];

array.push(5);

console.log(array);

const person = {
    name: 'Carlos',
    age: 23
}

person.name = 'peter';
person.age = 25;

console.log(person);

let a, b, c;

const d = 10, e = 20, f = 30;

console.log(d)
console.log(a)