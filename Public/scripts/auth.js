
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

}

