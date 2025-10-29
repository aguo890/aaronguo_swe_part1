// This function takes an array and shuffles it.
const shuffleArray = (arr) => {

    // First I handle a couple of edge cases. If the array is empty
    // or only has one thing in it there's nothing to shuffle.
    if (!Array.isArray(arr) || arr.length <= 1) {
        return arr;
    }

    // loop backwards from the last element.
    // [i] will be the index of the last element in the part of the array
    // that still needs to be shuffled.
    for (let i = arr.length - 1; i > 0; i--) {

        // Pick a random index [j] from the beginning of the array up to [i].
        const j = Math.floor(Math.random() * (i + 1));

        // swap the elements at index i and j.
        // quickiest way with ES6 syntax
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // The original array has been modified directly so I just return it after it is transformed.
    return arr;
};


// Testing the shuffleArray function

const myNumbers = [1, 2, 3, 4, 5, 6];
console.log("Original:", myNumbers);
shuffleArray(myNumbers);
console.log("Shuffled:", myNumbers);

const myStrings = ["a", "b", "c", "d", "e"];
console.log("\nOriginal:", myStrings);
shuffleArray(myStrings);
console.log("Shuffled:", myStrings);

// Testing my edge cases
console.log("\nShuffling empty array:", shuffleArray([]));
console.log("Shuffling single item array:", shuffleArray(["one"]));