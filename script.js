// Get the elements
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");

var submitBtn = document.getElementById("submitBtn");


// Name validation
function validateName() {

    if (nameInput.value.trim() === "") {

        nameError.textContent = "Name is required";
        return false;

    } else {

        nameError.textContent = "";
        return true;
    }
}


// Email validation
function validateEmail() {

    var email = emailInput.value;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Email is required";
        return false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Enter a valid email address";
        return false;

    } else {

        emailError.textContent = "";
        return true;
    }
}


// Password validation
function validatePassword() {

    var password = passwordInput.value;

    if (password === "") {

        passwordError.textContent = "Password is required";
        return false;

    } else if (password.length < 6) {

        passwordError.textContent = "Password must be at least 6 characters";
        return false;

    } else {

        passwordError.textContent = "";
        return true;
    }
}


// Check all fields
function checkForm() {

    var nameValid = validateName();
    var emailValid = validateEmail();
    var passwordValid = validatePassword();

    if (nameValid && emailValid && passwordValid) {

        submitBtn.disabled = false;

    } else {

        submitBtn.disabled = true;
    }
}


// Real-time validation
nameInput.addEventListener("input", checkForm);

emailInput.addEventListener("input", checkForm);

passwordInput.addEventListener("input", checkForm);


// Form submit
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration successful!");

});

