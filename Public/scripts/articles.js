document.addEventListener("DOMContentLoaded", () => {
    fetchArticles();

    const articleForm = document.getElementById("article-form");
    if (articleForm) {
        articleForm.addEventListener("submit", handleArticleSubmit);
    }

    const logoutButton = document.getElementById("logout-btn");
    if (logoutButton) {
        logoutButton.addEventListener("click", handleLogout);
    }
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

async function editUser(userId) {
    const realName = prompt("Enter new name:");
    const bio = prompt("Enter new bio:");

    if (!realName || !bio) {
        showAlert("Both name and bio are required.", "error");
        return;
    }

    try {
        const response = await fetch(`/api/users/${userId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ realName, bio })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert(data.message, "success");
        } else {
            showAlert(data.message || "Failed to update user details.", "error");
        }
    } catch (error) {
        console.error("Error updating user details:", error);
        showAlert("An unexpected error occurred. Please try again later.", "error");
    }
}

