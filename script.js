// Feature 3: Track 12-hour vs 24-hour format
let is24Hour = false;

// Feature 1: Select time element
const timeElement = document.getElementById("time");
// Feature 2: Select date element
const dateElement = document.getElementById("date");
// Feature 3: Select toggle button
const toggleBtn = document.getElementById("toggle-btn");

// Main function to update clock
function updateTime() {
    const now = new Date();
    
    // --- FEATURE 1: TIME ---
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = "";

    // Feature 3: Convert to 12-hour format if needed
    if (!is24Hour) {
        ampm = hours >= 12 ? " PM" : " AM";
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 becomes 12
    }

    // Feature 1: Pad with 0 to always show 2 digits
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Display time with AM/PM for 12-hour mode
    timeElement.textContent = `${hours}:${minutes}:${seconds}${ampm}`;

    // --- FEATURE 2: DATE ---
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0"); // +1 because months start at 0
    const year = now.getFullYear();
    
    dateElement.textContent = `${day}/${month}/${year}`;
}

// Feature 3: Toggle button functionality
toggleBtn.addEventListener("click", function() {
    is24Hour = !is24Hour;
    
    if (is24Hour) {
        toggleBtn.textContent = "Switch to 12-Hour";
    } else {
        toggleBtn.textContent = "Switch to 24-Hour";
    }
    
    updateTime(); // Update immediately on click
});

// Feature 1: Update every 1000ms = 1 second
setInterval(updateTime, 1000);

// Run once on page load so you don't wait 1 second
updateTime();