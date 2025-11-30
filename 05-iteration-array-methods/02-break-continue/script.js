// ?Break
for (let i = 0; i <= 10; i++) {
    if (i === 7) {
        console.log('Breaking...');
    };
    console.log(i);
};

// ?Continue
for (let i = 0; i <= 10; i++) {
    if (i === 7) {
        console.log('Skipping...');
        continue;
    }
    console.log(i);
}
