// Demonstrate the spread operator by copying one array into another array and combining two arrays.

let array1 = [1, 2, 3];
let array2 = [...array1, 4, 5, 6];
console.log(`Combined Array: ${array2}`);

let array3 = [7, 8, 9];
let array4 = [...array2, ...array3];
console.log(`Final Array: ${array4}`);