// IIFE
(function (){
    const user = 'Carlos';
    console.log(user);
    const hello = () => console.log('Hello World');
    hello();
})();

(function(name){
    console.log(`Hello ${name}`);
})('Mark');

(function hello(){
    console.log('Hello Dude');
    // hello();
})();