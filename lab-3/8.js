// Demonstrate the for...in loop by displaying all property names and values of a student object.
let student = {
    name: 'John Doe',
    age: 20,
    branch: 'Computer Science'
};

for (let property in student) {
    console.log(`${property}: ${student[property]}`);
}