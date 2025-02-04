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

// Submit a new article
async function handleArticleSubmit(event) {
    event.preventDefault();

    const title = document.getElementById("article-title").value.trim();
    const content = document.getElementById("article-content").value.trim();

    if (!title || !content) {
        alert("Title and content are required!");
        return;
    }

    try {
        const response = await fetch("/api/articles", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content })
        });

        if (response.ok) {
            alert("Article added successfully!");
            await fetchArticles();
            event.target.reset();
        } else {
            alert("Failed to add article.");
        }
    } catch (error) {
        console.error("Error adding article:", error);
    }
}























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

