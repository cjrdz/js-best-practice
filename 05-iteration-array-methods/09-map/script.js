// &Map Arrays
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1];

const doubledNumbers = numbers.map((number) => number * 2);

console.log(doubledNumbers);

// Same with forEach
const doubledNumbers2 = [];

numbers.forEach((number) => {
    doubledNumbers2.push(number * 2);
});

const companies = [
    { name: 'Microsoft', founded: 1995, category: 'Technology', bestYear: 25 },
    { name: 'Amazon', founded: 1994, category: 'Technology', bestYear: 20 },
    { name: 'Google', founded: 1998, category: 'Technology', bestYear: 15 },
    { name: 'Facebook', founded: 1990, category: 'Technology', bestYear: 10 },
    { name: 'Apple', founded: 1976, category: 'Technology', bestYear: 35 },
    { name: 'Netflix', founded: 2007, category: 'Entertainment', bestYear: 15 },
    { name: 'Uber', founded: 2009, category: 'Transportation', bestYear: 10 },
];

// Create an array of company names
const companyNames = companies.map(company => company.name);
console.log(companyNames);

// Create an array with just company and category
const companyCategory = companies.map(company =>  {
    return {
        name: company.name,
        category: company.category
    }
});
console.log(companyCategory);

// Create an array of objects of the length of each companies
const companyLength = companies.map((company) =>{
    return {
        name: company.name,
        length: company.founded - company.bestYear + ' years'
    }
});

// console.log(companyLength);

//Change map methods
// ^short version
const squareAndDouble = numbers
    .map((number) => Math.sqrt(number))
    .map((number) => number * 2);

console.log(squareAndDouble);

// !long version
const squareAndDouble2 = numbers
    .map(function (number){
        return Math.sqrt(number);
    })
    .map(function (sqrt){
        return sqrt * 2;
    })
    .map(function(sqrtDoubled){
        return sqrtDoubled * 2;
    });

console.log(squareAndDouble2);

// Chaining different methods
const evenDoubled = numbers
.filter((numbers) => numbers % 2 === 0)
.map(numbers => numbers * 2);

console.log(evenDoubled);