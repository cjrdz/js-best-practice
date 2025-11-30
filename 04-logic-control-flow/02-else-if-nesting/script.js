const d = new Date(10, 30, 2021, 20, 30, 0);
const hour = d.getHours();

if (hour < 12) {
    console.log('Good Morning');
}else if(hour < 18){
    console.log('Good afternoon');
}
else{
    console.log('Good night');
};

// *Nested if
if (hour < 12) {
    console.log('Good Morning');

    if(hour === 6) {
        console.log('Wake up');
    };
} else if (hour < 18) {
    console.log('Good afternoon');
}
else {
    console.log('Good night');
    if(hour >= 20){
        console.log('Sleep');
    };
};

// *Usage of And with &&
if (hour >= 7 && hour < 15){
    console.log('It is work time');
};

//  *Usage of or with ||
if(hour === 6 || hour ===20){
    console.log('Brush your teeth');
};