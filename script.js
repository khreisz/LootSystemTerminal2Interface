
const lootArray = [];

const form = document.getElementById("lootForm");
const lootNameInput = document.getElementById("lootName");
const lootValueInput = document.getElementById("lootValue");
const lootList = document.getElementById("lootList");
const totalValueDisplay = document.getElementById("totalValue");
const validationMessage = document.getElementById("validationMessage");

// Prevents the page from refreshing
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = lootNameInput.value.trim();
    const valueInput = lootValueInput.value;
    const value = Number(valueInput);

    if (name === "") {
        validationMessage.textContent = "Please enter a loot name.";
    }
    else if (valueInput === "" || isNaN(value) || value < 0) {
        validationMessage.textContent =
            "Please enter a valid non-negative loot value.";
    }
    else {
        validationMessage.textContent = "";

        lootArray.push({
            name: name,
            value: value
        });

        let lootOutput = "";

        for (let i = 0; i < lootArray.length; i++) {
            lootOutput += "<li>" +
                lootArray[i].name + " - " +
                lootArray[i].value + "</li>";
        }

        lootList.innerHTML = lootOutput;

        let total = 0;

        for (let i = 0; i < lootArray.length; i++) {
            total += lootArray[i].value;
        }

        totalValueDisplay.textContent =
            Math.round(total * 100) / 100;

        lootNameInput.value = "";
        lootValueInput.value = "";

        lootNameInput.focus();
    }
});

/*
Reflection:

When I used the breakpoint to debug my code, I noticed that entering a new loot item did not immediately change what was
displayed on the webpage. I could see that the item was first stored in the loot array when the push() method executed.
However, the loot list and total value remained unchanged until the rest of the code ran. After stepping through the
loops, I saw how the loot items were added to the list using innerHTML and how the total was updated using textContent.
This helped me understand that storing information in an array and displaying that information on a webpage are two 
separate steps.
*/
