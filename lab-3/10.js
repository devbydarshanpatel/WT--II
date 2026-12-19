// Demonstrate JavaScript array methods forEach() and map() using an array of numbers

let numbers = [1, 2, 3, 4, 5];

numbers.forEach((number) => {
    console.log(`Number: ${number}`);
});

let squaredNumbers = numbers.map((number) => number * number);
console.log(`Squared Numbers: ${squaredNumbers}`);