// ========== A. Dark Mode Toggle ==========
document.getElementById("themeBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        this.textContent = "Toggle Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        this.textContent = "Toggle Dark Mode";
    }
});

// Load saved theme preference on page load
window.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        document.getElementById("themeBtn").textContent = "Toggle Light Mode";
    }
});

// ========== B. Font Size Adjuster ==========
let currentFontSize = 12;

document.getElementById("increaseFontBtn").addEventListener("click", function () {
    if (currentFontSize < 24) {
        currentFontSize += 2;
        document.body.style.fontSize = currentFontSize + "px";
    }
});

document.getElementById("decreaseFontBtn").addEventListener("click", function () {
    if (currentFontSize > 10) {
        currentFontSize -= 2;
        document.body.style.fontSize = currentFontSize + "px";
    }
});

// ========== C. Edit Job Title ==========
document.getElementById("editJobBtn").addEventListener("click", function () {
    const currentTitle = document.getElementById("jobTitle").textContent;
    const newTitle = prompt("Enter new job title:", currentTitle);
    
    if (newTitle !== null && newTitle.trim() !== "") {
        document.getElementById("jobTitle").textContent = newTitle;
    }
});

// ========== D. Show / Hide Skills ==========
let skillsVisible = true;
document.getElementById("toggleSkillsBtn").addEventListener("click", function () {
    const skillsList = document.getElementById("skillsList");
    
    if (skillsVisible) {
        skillsList.style.display = "none";
        this.textContent = "Show Skills";
        skillsVisible = false;
    } else {
        skillsList.style.display = "block";
        this.textContent = "Hide Skills";
        skillsVisible = true;
    }
});

// ========== E. Live Character Counter ==========
const msgBox = document.getElementById("msgBox");
const counter = document.getElementById("counter");

msgBox.addEventListener("keyup", function () {
    const remaining = 200 - this.value.length;
    counter.textContent = remaining;
    
    // Change color based on remaining characters
    if (remaining <= 20) {
        counter.style.color = "red";
    } else if (remaining <= 50) {
        counter.style.color = "orange";
    } else {
        counter.style.color = "green";
    }
});

// ========== F. Form Validation ==========
document.getElementById("contactForm").addEventListener("submit", function (e) {
    const nameField = document.getElementById("nameField");
    const emailField = document.getElementById("emailField");
    
    const name = nameField.value.trim();
    const email = emailField.value.trim();
    
    if (name === "") {
        alert("Please enter your name before sending.");
        nameField.focus();
        e.preventDefault();
        return false;
    }
    
    if (email === "") {
        alert("Please enter your email before sending.");
        emailField.focus();
        e.preventDefault();
        return false;
    }
    
    alert("Message sent successfully!");
    e.preventDefault();
    return false;
});

// ========== G. Display Today's Date ==========
window.addEventListener("DOMContentLoaded", function () {
    const dateDisplay = document.getElementById("dateDisplay");
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = today.toLocaleDateString('en-US', options);
    
    dateDisplay.textContent = "Today: " + formattedDate;
});

// ========== H. Extra Feature: Time-Based Greeting ==========
window.addEventListener("DOMContentLoaded", function () {
    const greeting = document.getElementById("greeting");
    const currentHour = new Date().getHours();
    let greetingMessage = "";
    
    if (currentHour < 12) {
        greetingMessage = "Good Morning! Welcome to my profile!";
    } else if (currentHour < 18) {
        greetingMessage = "Good Afternoon! Hope you're having a great day!";
    } else {
        greetingMessage = "Good Evening! Thanks for visiting!";
    }
    
    greeting.textContent = greetingMessage;
});