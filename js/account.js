
// SHOW CREATE ACCOUNT FORM
function showRegister() {
    document.getElementById("register-form").style.display = "block";
    document.getElementById("login-form").style.display = "none";
    document.getElementById("account-message").innerHTML = "";
}

// SHOW LOGIN FORM
function showLogin() {
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
    document.getElementById("account-message").innerHTML = "";
}

// CREATE ACCOUNT
document.getElementById("register-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("reg-name").value;
    let email = document.getElementById("reg-email").value;
    let password = document.getElementById("reg-password").value;
    let confirm = document.getElementById("reg-confirm").value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("noorvaUser", JSON.stringify(user));

    document.getElementById("account-message").innerHTML =
        "Account created successfully! Please login.";

    showLogin();
});

// LOGIN
document.getElementById("login-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("login-email").value;
    let password = document.getElementById("login-password").value;

    let user = JSON.parse(localStorage.getItem("noorvaUser"));

    if (user && user.email === email && user.password === password) {

        localStorage.setItem("loggedInUser", user.name);

        alert("Welcome to NOORVA, " + user.name + "!");

        window.location.href = "index.html";

    } else {
        alert("Invalid email or password!");
    }
});
