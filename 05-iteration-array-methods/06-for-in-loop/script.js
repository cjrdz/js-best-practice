const colorObj = {
    color1: 'blue',
    color2:'red',
    color3: 'green',
    color4: 'yellow',
}

for (const key in colorObj) {
    console.log(key, colorObj[key]);
}

const colorArr = ['blue','red', 'green', 'yellow'];

for(const key in colorArr){
    console.log(colorArr[key]);
}