let x;

const name = 'Jonathan'
const age = 24

// Using concatenation
x = 'Hello my name is '+ name +'and I am ' + age + ' years old'

// Using backtick notation
x = `Hello my name is ${name} and I am ${age} years old`

// String properties and methods

const s = new String('Hello World');

x = typeof s;
// length returns the length of the string
x = s.length;

x = s[0];
// __proto__ shows all the methods
x = s.__proto__;
// toUpperCase and toLowerCase converts your string to upper and lower case
x = s.toUpperCase();
x = s.toLowerCase();

// chartAt locates your letter
x = s.charAt(0);
// indexOf locates your letter position
x = s.indexOf('d')
// subString locates your letter position from the beginning to the end
x = s.substring(0, 4);
x = s.substring(5);
// slice locates your letter position from any position back and forth
x = s.slice(-11, -6);
// trim gets rid of the blank spaces
x = s.trim();
// replace replace your string
x = s.replace('World', 'Jonathan');
// includes checks if your string includes another string with true or false
x = s.includes('Hello');
// valueOf returns the string value
x = s.valueOf();
// split splits your string into an array
x = s.split(' ');

console.log(x);