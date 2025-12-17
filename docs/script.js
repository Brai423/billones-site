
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


window.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        document.getElementById("themeBtn").textContent = "Toggle Light Mode";
    }
});

document.getElementById("editJobBtn").addEventListener("click", function () {
    const currentTitle = document.getElementById("jobTitle").textContent;
    const newTitle = prompt("Enter new job title:", currentTitle);
    
   
    if (newTitle !== null && newTitle.trim() !== "") {
        document.getElementById("jobTitle").textContent = newTitle;
    }
});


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