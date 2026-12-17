const DEMO_USERNAME = "admin"
const DEMO_PASSWORD = "password123"


const loginForm = document.querySelector("#loginForm, #login-form, form");
const usernameInput = document.querySelector("#username, #userName, #email");
const passwordInput = document.querySelector("#password, #passWord");
const errorModal = document.querySelector("#errorModal, #error-modal, .modal, #modal");
const closeModalBtn = document.querySelector("#closeModal, #close-modal, .close-btn, .close");
const sidebar = document.querySelector("#sidebar, .sidebar, aside");
const toggleBtn = document.querySelector("#sidebarToggle, #toggleBtn, #toggle-btn, .toggle-btn");
const navLinks = document.querySelectorAll("#sidebar a, .sidebar a, .nav-links a, .nav-link");


if (errorModal) {
errorModal.style.display = "none"
}

function showModal() {
if (errorModal) {
errorModal.style.display = "flex"

errorModal.classList.add("show");
}
}

function hideModal() {
if (errorModal) {
errorModal.style.display = "none"
errorModal.classList.remove("show");
}
}


if (closeModalBtn) {
closeModalBtn.addEventListener("click", hideModal);
}


if (errorModal) {
errorModal.addEventListener("click", function (e) {
if (e.target === errorModal) {
hideModal();
}
});
}

if (loginForm) {
loginForm.addEventListener("submit", function (e) {
e.preventDefault();

const username = usernameInput ? usernameInput.value.trim() : ""
const password = passwordInput ? passwordInput.value.trim() : ""

// Simple validation - empty fields = error
if (username === "" || password === "") {
showModal();
return;
}


if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {

window.location.href = "index.html"
} else {

showModal();
}
});
}

let sidebarOpen = false;

if (toggleBtn && sidebar) {
toggleBtn.addEventListener("click", function () {
sidebarOpen = !sidebarOpen;

if (sidebarOpen) {
sidebar.style.width = "272px"
toggleBtn.style.transform = "rotate(90deg)"
toggleBtn.style.transition = "transform 0.3s ease"
sidebar.style.transition = "width 0.3s ease"


navLinks.forEach(function (link) {
link.style.opacity = "1"
link.style.transition = "opacity 0.3s ease"
link.style.pointerEvents = "auto"
});
} else {

sidebar.style.width = "50px"
toggleBtn.style.transform = "rotate(0deg)"

navLinks.forEach(function (link) {
link.style.opacity = "0"
link.style.pointerEvents = "none"
});
}
});
}
