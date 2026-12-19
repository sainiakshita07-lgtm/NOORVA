
let loggedInUser = localStorage.getItem("loggedInUser");

let accountLinks = document.querySelectorAll('a[href="account.html"]');

accountLinks.forEach(function(link) {

    if (loggedInUser) {
        link.innerHTML = "HELLO, " + loggedInUser;
        link.href = "account.html";
    }

});
