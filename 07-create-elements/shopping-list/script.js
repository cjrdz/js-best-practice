// ~ <-------------------------------------------------- First Method -------------------------------------------------->

// ^Learning about using append

// const div = document.createElement('div');
//  div.className = 'my-element';
// div.id = 'my-element';
// div.setAttribute('title', 'My Element');

// div.innerHTML = '<h1>Hello World</h1>';

// const text = document.createTextNode('Hello World');
// div.appendChild(text);

// console.log(div);
// document.body.appendChild(div);
// document.querySelector('ul').appendChild(div);

// ^Quick & Dirty
// function createListItem(item) {
//     const li = document.createElement('li');

//     li.innerHTML = `${item}
//         <button class="remove-item btn-link text-red">
//             <i class="fa-solid fa-xmark"></i>
//         </button>`;

//     document.querySelector('.items').appendChild(li);
// }

// ?Clean & Performant
// function createNewItem(item) {
//     const li = document.createElement('li');
//     li.appendChild(document.createTextNode(item));

//     const btn = document.createElement('button');
//     btn.className = 'remove-item btn-link text-red';

//     const icon = document.createElement('i');
//     icon.className = 'fa-solid fa-xmark';

//     btn.appendChild(icon);
//     li.appendChild(btn);

//     document.querySelector('.items').appendChild(li);

// };

// ~ <-------------------------------------------------- Second Method -------------------------------------------------->

// &Function for Create Item
// function createNewItem(item) {
//     const li = document.createElement('li');
//     li.appendChild(document.createTextNode(item));

//     const button = createButton('remove-item btn-link text-red');

//     li.appendChild(button);

//     document.querySelector('.items').appendChild(li);

// };

// &Function for Create Button
// function createButton(classes) {
//     const button = document.createElement('button');
//     button.className = classes;

//     const icon = createIcon('fa-solid fa-xmark');
//     button.appendChild(icon);

//     return button;
// };

// &Function for Create Icon
// function createIcon(classes) {
//     const icon = document.createElement('i');
//     icon.className = classes;
//     return icon;
// };

// !Output
// createListItem('Eggs');
// createNewItem('Cheese');
// createNewItem('Water');

// ~ <-------------------------------------------------- Third Method -------------------------------------------------->

// function insertElement() {
//     const filter = document.querySelector('.filter');

//     const h1 = document.createElement('h1');
//     h1.textContent = 'insertAdjacentElement';

//     filter.insertAdjacentElement('beforeend', h1);
// };

// InsertAdjacentElement Example
// function insertText() {
//     const item = document.querySelector('li:first-child');
//     item.insertAdjacentText('afterend', 'insertAdjacentText');
// }

// InsertAdjacentText Example
// InsertAdjacentHTML Example

// function insertHTML() {
//     const clearBTN = document.querySelector('#clear');

//     clearBTN.insertAdjacentHTML('beforebegin', '<h2>insertAdjacentHTML</h2>');
// };

// InsertBefore Example
// function insertBeforeItem() {
//     const ul = document.querySelector('ul');
//     const li = document.createElement('li');
//     li.textContent = 'insertBefore';

//     const thirdItem = document.querySelector('li:nth-child(3)');

//     ul.insertBefore(li, thirdItem);
// };

/*
<!-- beforebegin -->
<p>
  <!-- afterbegin -->
  foo
  <!-- beforeend -->
</p>
<!-- afterend -->
*/

// Run functions
// insertElement();
// insertText();
// insertHTML();
// insertBeforeItem();

// * <-------------------------------------------------- Challenge -------------------------------------------------->

// function insertAfter(newEl, existingEl) {
//   existingEl.parentElement.insertBefore(newEl, existingEl.nextSibling);
// }

// New element to insert
// const li = document.createElement('li');
// li.textContent = 'insert me after!';

// Existing element to insert after
// const firstItem = document.querySelector('li:first-child');

// Our custom function
// insertAfter(li, firstItem);

// * <-------------------------------------------------- replacing elements -------------------------------------------------->

// function replaceFirstItem() {
//   const firstItem = document.querySelector('li:first-child');

//   const newItem = document.createElement('li');
//   newItem.textContent = 'Replaced Item';

//   firstItem.replaceWith(newItem);
// };

// function replaceSecondItem() {
//   const secondItem = document.querySelector('li:nth-child(2)');

//   secondItem.outerHTML = '<li>Replaced Second Item</li>';
  
// };

// function replaceAllItems() { 
//   const lis = document.querySelectorAll('li');

  // lis.forEach((item, index) => {
  //   if (index === 1) {
  //     item.outerHTML = '<li>Second Item</li>';
  //   } else {
  //     item.innerHTML = '<li>Item</li>';
  //   }
  // });

//   lis.forEach((item, index) => item.innerHTML = index === 1 ? '<li>Second Item</li>' : '<li>Item</li>');

// };

// function replacedChildHeading() {
//   const header = document.querySelector('header');
//   const h1 = document.querySelector('h1');

//   const h2 = document.createElement('h2');
//   h2.id = 'app-title';
//   h2.textContent = 'Shopping List';
//   header.replaceChild(h2, h1);
//  };

// replaceFirstItem();
// replaceSecondItem();
// replaceAllItems();
// replacedChildHeading();

// * <-------------------------------------------------- remove elements -------------------------------------------------->
function removeClearButton() { 
  const btnClear = document.querySelector('#clear');
  btnClear.remove();
};

function removeFirstItem() {
  const ul = document.querySelector('ul');
  const li = document.querySelector('li:first-child');

  ul.removeChild(li);
}

function removeItem(itemNumber) {
  const ul = document.querySelector('ul');
  const li = document.querySelector(`li:nth-child(${itemNumber})`);

  ul.removeChild(li);
}

function removeItem2(itemNumber) {
  const ul = document.querySelector('ul');
  const li = document.querySelectorAll('li')[itemNumber - 1];

  ul.removeChild(li);
}

function removeItem3(itemNumber) {
  const li = document.querySelectorAll('li');
  li[itemNumber - 1].remove();
}

const removeItem4 = (itemNumber) => document.querySelectorAll('li')[itemNumber - 1].remove();

removeClearButton();
// removeFirstItem();
// removeItem(1);
// removeItem2(1);
// removeItem3(1);
removeItem4(2);
