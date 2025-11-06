// ok here are the functions I made for the todo list
// my goal was making the logic for a UI but without any html code so all the tasks are just in a array in this file

// ----------- STATE MANAGEMENT -----------

// this array is kinda like my database it holds all the todo items
// i'm using let because the array itself doesnt get replaced just its contents
let todoList = [];

// i needed a way to give every new item a unique id so its easy to find later
// this counter just goes up by one each time
let nextId = 1;

// ----------- CONSTANTS -----------

// i used a const object for the statuses cuz i read its good practice
// it stops me from making typos like 'new' vs 'New' and its easy to see all of them
const STATUS = {
    NEW: 'New',
    WORKING_ON: 'Working on',
    FINISHED: 'Finished'
};


// ----------- CORE FUNCTIONALITY -----------

// creates a new task object and adds it to our main list
// a title and due date are required for a new task
function addItem(title, description, dateDue) {
    // first i thought about edge cases like a task without a title or due date isn't useful
    // so i added this check
    if (!title || !dateDue) {
        console.error("Error: Title and due date are required to create a to-do item.");
        return null;
    }

    // this is the structure for each todo item object
    // the id gets assigned automatically and dateCreated is set to right now
    // the status for new tasks is always New
    const newItem = {
        id: nextId++,
        title: title,
        description: description,
        dateCreated: new Date(),
        dateDue: new Date(dateDue),
        status: STATUS.NEW
    };

    // finally i just add the new item object to the end of the main array
    todoList.push(newItem);
    console.log(`Added: "${newItem.title}"`);
    return newItem;
}

// finds a todo item by its id and removes it from the list
// returns true if it deleted or false if it couldnt be found
function deleteItem(itemId) {
    const initialLength = todoList.length;

    // im using the filter method here its a nice es6 way to make a new array
    // with everything except the item i want to delete
    todoList = todoList.filter(item => item.id !== itemId);

    // to check if it worked i just see if the array is shorter than before
    if (todoList.length < initialLength) {
        console.log(`Deleted item with ID: ${itemId}`);
        return true;
    } else {
        console.error(`Error: Item with ID ${itemId} not found.`);
        return false;
    }
}

// finds an item and updates its properties from the updates object
function editItem(itemId, updates) {
    // first i have to find the task object in the array that matches the id
    // the find method is perfect for this since all the ids are unique
    const itemToEdit = todoList.find(item => item.id === itemId);

    // another edge case what if the id doesnt exist this will stop the function from crashing
    if (!itemToEdit) {
        console.error(`Error: Item with ID ${itemId} not found for editing.`);
        return null;
    }

    // now i loop through the updates object for each key like title or status
    // and then update that property in the item object
    for (const key in updates) {
        // i added this check so i dont accidentally change a tasks id or its dateCreated
        // since those should be permanent and this also stops random new properties from being added
        if (key !== 'id' && key !== 'dateCreated' && itemToEdit.hasOwnProperty(key)) {
            itemToEdit[key] = updates[key];
        }
    }

    console.log(`Edited item with ID: ${itemId}`);
    return itemToEdit;
}


// ----------- REORGANIZATION FUNCTIONALITY -----------

// this is a helper function to find an items position or index in the array
// i realized i was gonna need this same logic in a few places so i made a helper function to keep my code DRY
function findItemIndex(itemId) {
    return todoList.findIndex(item => item.id === itemId);
}

// swaps an item with the one above it
function moveItemUp(itemId) {
    const index = findItemIndex(itemId);

    // i had to handle the edge case where the items already at the top
    // or if it wasnt found it just cant move up
    if (index <= 0) {
        console.warn(`Cannot move item ID ${itemId} up.`);
        return false;
    }

    // i learned that es6 array destructuring is a really clean way to swap stuff
    // without needing a temp variable
    [todoList[index], todoList[index - 1]] = [todoList[index - 1], todoList[index]];

    console.log(`Moved item ID ${itemId} up.`);
    return true;
}

// swaps an item with the one below it
function moveItemDown(itemId) {
    const index = findItemIndex(itemId);

    // this is the opposite edge case if the items not found or if its already
    // the last one it cant move down
    if (index === -1 || index >= todoList.length - 1) {
        console.warn(`Cannot move item ID ${itemId} down.`);
        return false;
    }

    // same swapping logic as moveItemUp just for the next element
    [todoList[index], todoList[index + 1]] = [todoList[index + 1], todoList[index]];

    console.log(`Moved item ID ${itemId} down.`);
    return true;
}

// moves an item to the very top of the list
function moveItemToTop(itemId) {
    const index = findItemIndex(itemId);

    // again handling the edge case where it cant be moved
    if (index <= 0) {
        console.warn(`Cannot move item ID ${itemId} to the top.`);
        return false;
    }

    // this one was a little different i use splice to pull the item out of the array
    // splice returns an array of whats removed so i destructure it to just get the object
    const [itemToMove] = todoList.splice(index, 1);

    // then i use unshift to put it right at the beginning of the list
    todoList.unshift(itemToMove);

    console.log(`Moved item ID ${itemId} to the top.`);
    return true;
}


// ----------- ADDITIONAL FUNCTIONALITY -----------

// this was an extra feature i thought of it just gets all tasks with a specific status
// you could use it to make a view for like all finished tasks
function filterByStatus(status) {
    return todoList.filter(item => item.status === status);
}


// another useful feature sorting the whole list by the due date
// the order parameter lets you sort it from soonest to latest or whatever
function sortByDueDate(order = 'asc') {
    todoList.sort((a, b) => {
        // the sort method works by comparing two items a and b
        // and if you subtract their dates you get a neg or pos value
        // and thats how sort knows how to order them
        return order === 'asc' ? a.dateDue - b.dateDue : b.dateDue - a.dateDue;
    });
    console.log(`Sorted list by due date (${order}ending).`);
}

// this is a helper for testing things it prints the list to the console
// i found console table and thought it was a cool way to see the array of objects without making a real ui
// function displayList() {
//     console.log("\n--- CURRENT TO-DO LIST ---");
//     if (todoList.length === 0) {
//         console.log("(The list is empty.)");
//     } else {
//         console.table(todoList, ["id", "title", "status", "dateDue"]);
//     }
//     console.log("--------------------------\n");
// }
function displayList() {
    console.log("\n--- CURRENT TO-DO LIST ---");
    if (todoList.length === 0) {
        console.log("(The list is empty.)");
    } else {
        // manually format the output to ensure consitency 
        const pad = (str, len) => String(str).padEnd(len);

        console.log(`${pad('ID', 5)}${pad('Title', 35)}${pad('Status', 15)}${pad('Due Date', 25)}`);
        console.log('-'.repeat(80));

        todoList.forEach(item => {
            const formattedDate = item.dateDue.toISOString().split('T')[0];
            console.log(`${pad(item.id, 5)}${pad(item.title, 35)}${pad(item.status, 15)}${pad(formattedDate, 25)}`);
        });
    }
    console.log("--------------------------\n");
}


// ----------- DEMONSTRATION OF USAGE -----------
// i included this block to show how the functions work and kinda test my logic as i went
console.log("Initializing Simple To-Do List...");
displayList();
addItem("Finish project proposal", "Write up the final draft.", "2023-11-10");
addItem("Buy groceries", "Milk, bread, cheese.", "2023-11-05");
addItem("Schedule dentist appointment", "For a check-up.", "2023-11-15");
displayList();
editItem(2, { status: STATUS.WORKING_ON, description: "Milk, bread, cheese, and eggs." });
moveItemToTop(2);
displayList();
editItem(1, { status: STATUS.FINISHED });
deleteItem(3);
displayList();