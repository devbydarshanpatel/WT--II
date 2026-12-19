// Demonstrate array and object destructuring by extracting values from an array and properties from an object.

let fruits = ['apple', 'banana', 'cherry'];
let [firstFruit, secondFruit, thirdFruit] = fruits;
console.log(`First Fruit: ${firstFruit}, Second Fruit: ${secondFruit}, Third Fruit: ${thirdFruit}`);

let student = {
    name: 'Jane Doe',
    age: 22,
    branch: 'Electrical Engineering'
};
let { name: studentName, age: studentAge, branch: studentBranch } = student;
console.log(`Student: ${studentName}, Age: ${studentAge}, Branch: ${studentBranch}`);