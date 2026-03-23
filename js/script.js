// Function to check if password is valid
function isValidPassword(password, username) {
    // Check length
    if (password.length < 8) {
        return false;
    }

    // Check for spaces
    if (password.includes(" ")) {
        return false;
    }

    // Check if password contains username
    if (password.includes(username)) {
        return false;
    }

    // If all conditions are correct
    return true;
}

// Testing the function
console.log(isValidPassword("mypassword1", "john"));   // true
console.log(isValidPassword("john12345", "john"));     // false
console.log(isValidPassword("pass word1", "john"));    // false
console.log(isValidPassword("short1", "john"));        // false
console.log(isValidPassword("securePass99", "emma"));  // true
console.log(isValidPassword("emma2024pass", "emma"));  // false
