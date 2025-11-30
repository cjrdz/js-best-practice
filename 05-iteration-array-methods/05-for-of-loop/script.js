const items = ['Books', 'Pencils', 'Pens', 'Glasses', 'Shoes', 'Socks', 'Jackets'];
const users = [
    { name: 'Carlos' }, 
    { name: 'Jonathan' },
    { name: 'Josh' },
]

// for (const item of items) {
//     console.log(item);
// };

for (const user of users) {
    console.log(user.name);
};

// Loop over strings
const str = 'Hello World';

for (const letter of str) {
    console.log(letter);
};

// Loop over maps
const map = new Map();
map.set('name', 'Josh');
map.set('age', 27);

for (const [key, value] of map) {
    console.log(key, value);
}