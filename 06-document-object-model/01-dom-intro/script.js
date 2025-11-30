// console.log(window);
// console.dir(window.document);

console.log(document.body.innerHTML);

console.log(document.links[0]);

// !You can change the content from the scripts
// document.body.innerHTML = '<h1>Hello World</h1>';
// document.write('<h1>Hello World</h1>');

console.log(document.getElementById('main'));
const main = document.getElementById('main');

// main.innerHTML = '<h1>Hello World</h1>';
// !You can change the content from the scripts with document.querySelector
document.querySelector('#main').innerHTML = '<h1>Hello Main</h1>';