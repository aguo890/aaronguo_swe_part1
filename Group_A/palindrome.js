// console.log("This is a placeholder for palindrome.js");
// for refrence, I am using node.js and i am running the code directly in the terminal

// checks if the given string is a palindrome
// make sure to check if the string is the same forwards and backwards
// make sure to ignore capitalization spaces and punctuation and characters that are not letters or numbers

function isPalindrome(str) {
    // edge cases 
    // 1. make sure the input is a string
    if (typeof str !== 'string') {
        console.log("Input is not a string");
        return false;
    }

    // 2. if the string is empty, it would technically be a palindrome, we will say sure thats true
    if (str.length === 0) {
        return true;
    }

    // Core logic
    // 3. first clean the string for standardized comparisons 
    //    - convert to lowercase
    //    - remove non-alphanumeric characters (punctuation, spaces, only keep letters and numbers)

    const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');

    // 4. now we will manually reverse the cleaned string
    //    - first split('') turns the string to an array of characters like ['m','a','d','a','m'] or car -> ['c','a','r']
    //    - reverse('') literally reverses that array like ['c','a','r'] -> ['r','a','c']
    //    - join('') puts that array back together and makes it a string. "rac"
    const reversedStr = cleanedStr.split('').reverse().join('');

    // 5. finally compare the cleaned string to the reversed string

    return cleanedStr === reversedStr;
}


// Execution 

// block is only ran when the script is executed directly from the terminal
if (require.main === module) {

    // get user input from the command line arguments
    // like 
    // process.argv[0] is going to be the node executable
    // process.argv[1] is going to be the path to this script palindrome.js
    // process.argv[2] is going to be the first argument the user will provide for us

    const userInput = process.argv[2];

    // check if the user provided any input

    if (!userInput) {
        console.log("how to use: node palindrome.js <string_to_check>");
        console.log("input a string in <string_to_check> to see if it is a palindrome");
    } else {
        // call isPalindrome when we have user input
        const result = isPalindrome(userInput);

        // provide a intuitive output for the user based on the result
        if (result) {
            console.log(`"${userInput}" is a palindrome!`);

        } else {
            console.log(`"${userInput}" is not a palindrome.`);
        }
    }
}


