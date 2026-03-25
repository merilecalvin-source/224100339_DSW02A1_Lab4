// Getting the page elements
const picsDiv = document.getElementById("pics");       // original images container
const favouritesField = document.getElementById("favorites"); // favorites container 
const actionsList = document.getElementById("actions"); // action logs

// Convert HtmlCollection to array
const images = Array.from(picsDiv.getElementsByTagName("img"));

// Track how many images have been selected
let selectedCount = 0;

// Function to log actions
function logAction(message) {
    const li = document.createElement("li");
    li.textContent = message;
    actionsList.appendChild(li);
}

// Function to move image to favorites
function moveToFavorites(img) {
    if (img.classList.contains("selected")) return; // prevent duplicates

    img.classList.add("selected");
    img.style.border = "3px solid green";

    // Add to favorites
    favouritesField.appendChild(img);

    selectedCount++;
    logAction(`Moved ${img.src} to favorites`);
    alert(`Image selected as favorite number ${selectedCount}`);

    // All images selected alert
    if (selectedCount === images.length) {
        alert("All images have been selected!");
    }
}

// Function to revert image back to original container
function revertImage(img) {
    if (!img.classList.contains("selected")) return; // only revert selected images

    img.classList.remove("selected");
    img.style.border = "";

    // Move back to original container in original order
    const index = images.indexOf(img);
    const currentChildren = Array.from(picsDiv.children);

    if (currentChildren.length === 0 || index >= currentChildren.length) {
        picsDiv.appendChild(img);
    } else {
        picsDiv.insertBefore(img, currentChildren[index]);
    }

    selectedCount--;
    logAction(`Reverted ${img.src} back to main list`);
}

// Add click event to all images in the original container
images.forEach((img) => {
    img.addEventListener("click", function () {
        moveToFavorites(img);
    });
});

// Add click event on favorites field to revert images
favouritesField.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        revertImage(e.target);
    }
});