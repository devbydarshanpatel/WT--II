// Demonstrate JavaScript array methods filter() and find() using an array of student marks.

let studentMarks = [85, 92, 78, 90, 88];

let passingMarks = studentMarks.filter((mark) => mark >= 80);
console.log(`Passing Marks: ${passingMarks}`);

let firstFailingMark = studentMarks.find((mark) => mark < 80);
console.log(`First Failing Mark: ${firstFailingMark}`);