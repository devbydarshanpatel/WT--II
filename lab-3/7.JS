// Demonstrate default parameters by creating a function that accepts a user's name and displays a default name if no argument is passed.
function displayUserName(name = "John Doe") {
    console.log(`User Name: ${name}`);
}

displayUserName("Alice");
displayUserName();