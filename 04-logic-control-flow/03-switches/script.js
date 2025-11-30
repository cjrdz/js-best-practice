const d = new Date(2022, 1, 12, 7, 30, 0);
const month = d.getMonth();
const hour = d.getHours();

switch (month){
    case 1:
        console.log('It is January');
        break;
    case 2:
        console.log('It is February');
        break;
    case 3:
        console.log('It is March');
        break;
    default:
        console.log('It is a invalid month');
}

switch (true) {
    case hour < 12:
        console.log('Good Morning');
        break;
    case hour < 18:
        console.log('Good afternoon');
        break;
    case hour < 24:
        console.log('Good night');
        break;
    default:
        console.log('It is a invalid hour');
}