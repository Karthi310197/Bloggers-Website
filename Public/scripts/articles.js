document.addEventListener("DOMContentLoaded", () => {
    console.log('App initialized');
});

async function handleLogout() {
    try {
        const response = await fetch("/logout", { method: "POST" });

        if (response) {
            alert("Logged out successfully!");
            window.location.href = "/login"; // Redirect to login page
        } else {
            alert("Logout failed. Please try again.");
        }
    } catch (error) {
        console.error("Error logging out:", error);
        alert("An error occurred while logging out.");
    }
}

async function deleteAccount(){
    try {
        const response = await fetch("/delete", { method: "DELETE" });
        if (response) {
            alert("User deleted successfully!");
            window.location.href = "/register"; // Redirect to login page
        } else {
            alert("Logout failed. Please try again.");
        }
    } catch (error) {
        console.error("Error logging out:", error);
        alert("An error occurred while logging out.");
    }
}


