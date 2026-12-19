// Demonstrate the rest parameter by creating a function that accepts multiple numbers and displays all received arguments

function displayNumbers(...numbers) {
    console.log(`Received Numbers: ${numbers}`);
}

displayNumbers(1, 2, 3, 4, 5);