// Getting page elements
const expected = document.getElementById("expected");
const actual = document.getElementById("actual");
const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const result = document.getElementById("result");

// Compare button
compareBtn.addEventListener("click", function () {

    // Clear previous results
    result.innerHTML = "";
    result.className = "";

    // Checking if both text areas are empty
    if (expected.value.trim() === "" && actual.value.trim() === "") {
        const li = document.createElement("li");
        li.textContent = "Please enter text in both areas";
        result.appendChild(li);
        return;
    }

    // Split text into lines
    const expectedLines = expected.value.split("\n");
    const actualLines = actual.value.split("\n");

    // Create list for differences
    const ol = document.createElement("ol");
    ol.id = "differences";

    let hasDifferences = false;

    // Checking if line counts differ
    if (expectedLines.length !== actualLines.length) {
        const li = document.createElement("li");
        li.textContent = `Line count differs: Expected ${expectedLines.length}, Actual ${actualLines.length}`;
        ol.appendChild(li);
        hasDifferences = true;
    }

    // Compare lines one by one
    const max = Math.max(expectedLines.length, actualLines.length);
    for (let i = 0; i < max; i++) {
        if (expectedLines[i] !== actualLines[i]) {
            const li = document.createElement("li");
            li.textContent = `Line ${i + 1} is different`;
            ol.appendChild(li);
            hasDifferences = true;
        }
    }

    // Display results
    if (hasDifferences) {
        ol.classList.add("change");
        const message = document.createElement("p");
        message.textContent = "Texts are different";
        result.appendChild(message);
        result.appendChild(ol);
    } else {
        const li = document.createElement("li");
        li.textContent = "No differences found";
        result.classList.add("nochange");
        result.appendChild(li);
    }
});

// Clear button
clearBtn.addEventListener("click", function () {
    expected.value = "";
    actual.value = "";
    result.innerHTML = "";
    result.className = "";
});