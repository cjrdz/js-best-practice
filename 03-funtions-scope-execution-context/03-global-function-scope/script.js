// alert('Hello World');
// console.log(innerWidth + 'px');

// Global var
const x = 100;

console.log(x, 'in global');

function run(){
    console.log(window.innerWidth + 'px');
    console.log(x, 'in function');
};

run();

if(true){
    console.log(x, 'in block');
}

function add(){
    const x = 300;
    const y = 200;
    // private var
    console.log(x + y);
};

add();