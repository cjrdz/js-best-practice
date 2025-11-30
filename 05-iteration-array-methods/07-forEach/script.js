const socials = ['Twitter', 'Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'Reddit', 'TikTok'];

// console.log(socials.__proto__);

// ?Long method
// socials.forEach(function (item) {
//     console.log(item);
// })

// !Short method
// socials.forEach((item, index, arr) => {console.log(`${index} - ${item}`);})

// *Using function
function logSocials(social) {
    console.log(social);
};

// socials.forEach(logSocials);

// &Using Objects
const socialObjs = [
    { name: 'Twitter', url: 'https://twitter.com' },
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'Facebook', url: 'https://facebook.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
    { name: 'Reddit', url: 'https://reddit.com' },
    { name: 'TikTok', url: 'https://tiktok.com' },
];

socialObjs.forEach((item) => console.log(item.url));
