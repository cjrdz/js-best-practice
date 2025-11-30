// JSON data object
const post = {
    id: 1,
    title: 'Post One',
    body: 'This is post one',
};

// Convert to JSON string
const str = JSON.stringify(post);

//  Parse JSON
const obj = JSON.parse(str);

//  convert into array

const posts = [
    {
        id: 1,
        title: 'Post One',
        body: 'This is post one',
    },
    {
        id: 2,
        title: 'Post Two',
        body: 'This is post two',
    }
];

const str2 = JSON.stringify(posts);

console.log(str2);

// Remember you can't access to JSON's directly
// You will need to parse it into an obj