if(true){
    console.log("True");
};
if(false){
    console.log("This is not true");
};

const x = 10;
const y = 50;

if (x >= y){
    console.log(`${x} is greater than or equal to ${y}`);
};

if (x === y){
    console.log(`${x} is equal to ${y}`);
} else{
    console.log(`${x} is Not equal to ${y}`);
};

if(x !== y){
    const z = 20;
    console.log(`${z} is 20`)
};

// Shorthand If, NOT RECOMMENDED
if(x >= y) console.log(`${x} is greater than or equal to ${y}`);
else console.log(`${x} is less than ${y}`);