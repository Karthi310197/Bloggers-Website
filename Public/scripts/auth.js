//Adding the event listener for loading the page
document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("register-form");
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener("submit", handleRegister);
    }
});


// For handling the Login

async function handleLogin(event) {
    event.preventDefault();

    // Getting the inputs
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;


    //validate the input
    if (!username || !password) {
        showAlert("Both username and password are required.", "error");
        return;
    }

    //Login request to server
    try {
        const response = await fetch("/api/users/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, password})
        });

        const data = await response.json();   // Handle login
        if (response.ok) {
            showAlert(data.message, "success");
            setTimeout(() => (window.location.href = "/articles"), 1500);
        } else {
            showAlert(data.message || "Login failed.", "error");
        }
    } catch (error) {
        console.error("Error logging in:", error);
        showAlert("An unexpected error occurred. Please try again later.", "error");


    }

}
    //Handle Registration

    async function handleRegister(event) {
        event.preventDefault();


        // Getting the inputs

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const realName = document.getElementById("real-name").value.trim();
        const dob = document.getElementById("dob").value;
        const bio = document.getElementById("bio").value.trim();

        // validating the inputs
        if (password !== confirmPassword) {
            showAlert("Passwords do not match!", "error");
            return;
        }

        //Sending a Registration Request to the Server

        try {
            const response = await fetch("http://localhost:3000/api/users/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({username, password, realName, dob, bio})
            });


            const data = await response.json(); // Handling the server response

            //Handling the Server Response

            if (response.ok) {
                showAlert(data.message, "success");
                setTimeout(() => (window.location.href = "/login"), 1500);
            } else {
                showAlert(data.message || "Registration failed.", "error");
            }

            //Handling Unexpected Errors
        } catch (error) {
            console.error("Error during registration:", error);
            showAlert("An unexpected error occurred. Please try again later.", "error");
        }
    }


    function showAlert(message, type) {
            const alertBox = document.createElement("div");
            alertBox.className = `alert ${type}`;
            alertBox.textContent = message;

            document.body.appendChild(alertBox);

            setTimeout(() => {
                alertBox.remove();
            }, 3000);
        }







