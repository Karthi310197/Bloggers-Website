//Adding the event listener for loading the page

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }
});


// For handling the register

async function handleRegister(event) {
    event.preventDefault();

    // Getting the inputs
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;


    //validate the input
    if (!username || !password) {
        showAlert("Both username and password are required.", "error");
        return;
    }


    try {
        const response = await fetch("/api/users/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, password})
        });

    }
}