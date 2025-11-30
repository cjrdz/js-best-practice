// With && all have to be true for its to be a truthy value
console.log(10 > 20 && 30 < 15 && 40 > 30);
// With || at least one has to be true for its to be a truthy value
console.log(10 > 20 || 30 < 15 || 40 > 30);

//  With && will return first falsy value or the last value
a = 10 && 20;
a = 10 && 20 && 30;
a = 10 && 0 && 30;
a = 10 && '' && 0 && 30;

console.log(a);

const posts = ['post1', 'post2', 'post3'];
// ^ using && for not showing undefined
posts.length > 0 && console.log(posts[0]);

let b;

b = 10 || 20;
b = 0 || 20;
b = 0 || null || '' ||undefined;
console.log(b);

// ?Using ?? returns the right side operand when the left is null or undefined
let c;

c = 10?? 20;
c = null?? 20;
c = undefined?? 30;
c = 0 ?? 30;
c = ''?? 30;

console.log(c);