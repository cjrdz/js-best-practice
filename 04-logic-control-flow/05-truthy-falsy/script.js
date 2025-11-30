// *String will always be a true

// const email = 'test@test.com';

// if (email){
//     console.log('You passed the email test');
// }

// !Falsy Values:
// 0
// ''
// null
// undefined
// NaN

// *Truthy Values:
// Everything else that is no falsy
// 1
// '0' in a string
// 'test' string
// true
// 'false' in a string
// [] empty array
// {} empty object
// function(){} empty function


const x = 0;

if (x) {
    console.log('This is truthy');
}else {
    console.log('This is falsy');
}

console.log(Boolean(x));

// Truthy and falsy caveats

const children = 0;

if (children !== undefined) {
    console.log(`There are ${children} children`);
}else {
    console.log('Please enter number of children');
}

// Truthy checking for empty arrays
const posts = [];
console.log(posts.length);
if (posts.length) {
    console.log('There are posts');
}else {
    console.log('There are no posts');
}

// Truthy checking for empty objects
const user = {
    // name: 'Jonathan',
    // age: 24,
};

if (Object.keys(user).length) {
    console.log('User is listed');
}else {
    console.log('No user found');
}

// Loose Equality (==)
console.log(false===0);
console.log(false===null);
console.log(false===undefined);
console.log(false===NaN);
console.log(false==='');
console.log(false==[]);
console.log(false=={});
console.log(false==function(){});