const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// &Long method
// const evenNumbers = numbers.filter(function(number){
//     return number % 2 === 0;
// });

// *Shot method
// const evenNumbers = numbers.filter(number => number % 2 === 0);

// !Using forEach
// const evenNumbers = [];
// numbers.forEach(number =>{
//     if(number % 2 === 0){
//         evenNumbers.push(number);
//     }
// });

// console.log(evenNumbers);

// ^Using arrays

const companies = [
    { name: 'Microsoft', founded: 1995, category: 'Technology', bestYear: 2015 },
    { name: 'Amazon', founded: 1994, category: 'Technology', bestYear: 2015 },
    { name: 'Google', founded: 1998, category: 'Technology', bestYear: 2015 },
    { name: 'Facebook', founded: 1990, category: 'Technology', bestYear: 2015 },
    { name: 'Apple', founded: 1976, category: 'Technology', bestYear: 2015 },
    { name: 'Netflix', founded: 2007, category: 'Entertainment', bestYear: 2015 },
    { name: 'Uber', founded: 2009, category: 'Transportation', bestYear: 2015 },
];

// Get only category names
const companyCategory = companies.filter(company => company.category === 'Technology');

// console.log(companyCategory);

// Get the companies that started 2000 and had the best year
const earlyCompanies = companies.filter(company => company.founded < 2000 && company.bestYear === 2015);

console.log(earlyCompanies);

// Get companies that recent started
const recentCompanies = companies.filter(company => company.founded > 2000);

console.log(recentCompanies);