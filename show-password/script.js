const passwordInput = document.getElementById("password");
const toggle = document.getElementById("toggle");

toggle.addEventListener("change", () => {
    passwordInput.type = toggle.checked ? "text" : "password";
});
