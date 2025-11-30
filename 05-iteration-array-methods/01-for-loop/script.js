// For Loop

// for (let i = 0; i <= 10; i++) {
//     if (i === 7){
//         // console.log('7 is my lucky number');
//     }else{

//         // console.log('Number' + i);
//     };
// };

// Nest loops
// for (let i = 1; i <= 10; i++) {
//     console.log('Number ' + i);

//     for (let j = 1; j <= 10; j++) {
//         console.log(`${j} * ${i} = ${j * i}`);
//     }
// }

// Loop through an array
const names = ['Josh', 'Jane', 'John', 'Jill'];

for (let i = 0; i < names.length; i++) {
    if (i === 3) {
        console.log(names[i] + ' is a great name');
    } else {
        console.log(names[i]);
    }
}