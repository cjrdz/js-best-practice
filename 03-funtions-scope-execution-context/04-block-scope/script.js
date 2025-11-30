const x = 100;
const foo = 1;
var bar = 2; 

if (true){
    const y = 200;
    console.log(x + y);
};

// console.log(x + y);

for (let i = 0; i <= 3; i++) {
    console.log(i);
};

// console.log(i);

if (true) {
    const a = 100;
    let b = 200;
    // Var is not block scope
    var c = 300;
};

console.log(c);

function run(){
    var d = 100;
    console.log(d);
};

run();
// console.log(d);