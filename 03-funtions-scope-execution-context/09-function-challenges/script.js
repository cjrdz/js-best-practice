// Challenge 1
// function method
// function getCelsius(f){
//     const celsius = (f - 32) * 5 / 9;
//     return celsius;
// };

// const method one line
const getCelsius = (f) => (f - 32) * 5 / 9;

console.log(`The temp is ${getCelsius(50)} \xB0C`);

// Challenge 2
function minMax(arr) {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    console.log(min, max);

    return {
        min,
        max
    }
};

console.log(minMax([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

// Challenge 3
((length, width) => {
    const area = length * width;
    const output = `The area of the rectangle with a length of
    ${length} and a width of ${width} is ${area}`;

    console.log(output);
})(20, 10);
