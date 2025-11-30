const age = 18;

// Using an if statement
if (age >= 18) {
    console.log(`your age is ${age}`, 'You are old enough to vote');
} else {
    console.log(`your age is ${age}`, 'You are not old enough to vote');
}

// Using a ternary operator
age >= 18 ? console.log('You can vote') : console.log('You can not vote');

// Assigning a conditional value to a var
const canVote = age >= 18 ? true : false;
const canVote2 = age >= 18 ? 'You can vote' : 'You cannot vote';

console.log(canVote);
console.log(canVote2);

// Multiple statements

const auth = true;
// let redirect;

// if (auth) {
//     alert('You are logged in');
//     redirect = '/Dashboard';
// } else {
//     alert('You are not logged in');
//     redirect = '/Login';
// }

// const redirect = auth ?
// (alert('Welcome to the dashboard'), '/Dashboard') 
// : (alert('Please log in'), '/Login');

// console.log(redirect);

// auth ? console.log('Hello from the dashboard') : null;

auth && console.log('Welcome to the dashboard');