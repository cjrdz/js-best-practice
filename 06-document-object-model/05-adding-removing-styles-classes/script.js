const text = document.querySelector('p');
const itemList = document.querySelector('.item-list');
const items = document.querySelector('li');

function run() {
    // ClassName
    // console.log(itemList.className);
    // text.className = 'card dark';

    // ClassList
    // console.log(itemList.classList);

    itemList.classList.forEach(c => console.log(c));

    // ^Add and Remove
    // text.classList.add('dark');
    // text.classList.remove('card');
    text.classList.replace('card','dark');

    // !Toggle function
    // text.classList.toggle('dark');
    // text.classList.toggle('hidden');

    // ~Change Styles
    // itemList.style.lineHeight = '3';

    items.forEach((item, index) => {
        item.style.color = 'red';
        
        if (index === 2) {
            item.style.color = 'blue';
        }
    });

}

document.querySelector('button').onclick = run;