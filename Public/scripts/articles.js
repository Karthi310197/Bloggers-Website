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

function showAlert(message, type) {
    const alertBox = document.createElement("div");
    alertBox.className = `alert ${type}`;
    alertBox.textContent = message;

    document.body.appendChild(alertBox);
    setTimeout(() => {
        alertBox.remove();
    }, 3000);
}

// Fetch all articles
async function fetchArticles() {
    try {
        const response = await fetch("/api/articles");
        const articlesList = document.getElementById("articles-list");

        if (response.ok) {
            const articles = await response.json();
            // Ensure articles is an array
            const articlesArray = Array.isArray(articles) ? articles : [articles];
            console.log("articlesArray", articlesArray)
            articlesList.innerHTML = "";

            articlesArray.forEach((article) => {
                const imageUrl = article.image_url ? ('/uploads/' + article.image_url) : '/uploads/default.jpg';
                const articleDiv = document.createElement("div");
                articleDiv.className = "article";
                articleDiv.innerHTML = `
                    <h3>${article.title}</h3>
                    <p>${article.content}</p>
                    <img src="${imageUrl}" alt="image" width="600" height="500" />
                    <button class="btn1" onclick="likeArticle(${article.id})">Like (${article.likes || 0})</button>
                    <button class="btn1" onclick="viewComments(${article.id})">View Comments</button>
                    <button class="btn1" onclick="editArticle(${article.id})">Edit</button>
                    <button class="btn1" onclick="deleteArticle(${article.id})">Delete</button>
                `;
                articlesList.appendChild(articleDiv);
            });
        } else {
            articlesList.innerHTML = "<p>Failed to load articles.</p>";
        }
    } catch (error) {
        console.error("Error fetching articles:", error);
    }
}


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
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({title, content})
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

///Like an article
async function likeArticle(articleId) {
    try {
        const response = await fetch(`/api/articles/${articleId}/like`, {
            method: "POST"
        });
        const responseData = await response.json();

        if (response.ok) {
            alert("Article liked!");
            await fetchArticles(); // Refresh the articles list to update the like count
        } else {
            alert("Failed to like article.");
        }
    } catch (error) {
        console.error("Error liking article:", error);
    }
}

// Edit an article
async function editArticle(articleId) {
    const title = prompt("Enter new title:");
    const content = prompt("Enter new content:");

    if (!title || !content) return;

    try {
        const response = await fetch(`/api/articles/${articleId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({title, content})
        });

        if (response.ok) {
            alert("Article updated successfully!");
            fetchArticles();
        } else {
            alert("Failed to update article.");
        }
    } catch (error) {
        console.error("Error updating article:", error);
    }
}

//Delete an article
async function deleteArticle(articleId) {
    const confirmDelete = confirm("Are you sure you want to delete this article?");

    if (!confirmDelete) return;

    try {
        const response = await fetch(`/api/articles/${articleId}`, {method: "DELETE"});

        if (response.ok) {
            alert("Article and its comments deleted successfully!");
            fetchArticles(); // Refresh the articles list
        } else {
            const data = await response.json();
            alert(data.message || "Failed to delete article.");
        }
    } catch (error) {
        console.error("Error deleting article:", error);
        alert("An error occurred while deleting the article.");
    }
}

// View comments for an article
function viewComments(articleId) {
    window.location.href = `/comments?id=${articleId}`;
}


async function handleLogout() {
    try {
        const response = await fetch("/logout", {method: "POST"});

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

async function deleteAccount() {
    try {
        const response = await fetch("/api/users/delete", {method: "DELETE"});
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

async function editUser() {
    // Simulated existing user data (Replace with API call if needed)
    const existingUserData = {
        realName: "John Doe",
        bio: "A passionate writer.",
        dob: "1995-06-15",
        username: "johndoe123"

    };

    // Populate fields with user data
    document.getElementById("realName").value = existingUserData.realName;
    document.getElementById("bio").value = existingUserData.bio;
    document.getElementById("dob").value = existingUserData.dob;
    document.getElementById("username").value = existingUserData.username;


    // Replace form inputs dynamically (this makes the input fields reappear)
    document.getElementById("edit-user-container").innerHTML = `
        <input type="text" id="realName" value="${existingUserData.realName}" required>
        <input type="text" id="bio" value="${existingUserData.bio}" required>
        <input type="date" id="dob" value="${existingUserData.dob}" required>
        <input type="text" id="username" value="${existingUserData.username}" required>
        <button type="button" onclick="updateUser()">Save Changes</button>
    `;
}

async function updateUser() {
    const realName = document.getElementById("realName").value;
    const bio = document.getElementById("bio").value;
    const dob = document.getElementById("dob").value;
    const username = document.getElementById("username").value;

    if (!realName || !bio) {
        alert("Both name and bio are required.");
        return;
    }

    try {
        const response = await fetch(`/api/users/update`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({realName, bio, dob, username})
        });

        if (response.ok) {
            alert("User updated successfully!");
        } else {
            alert("Failed to update user details.");
        }
    } catch (error) {
        console.error("Error updating user:", error);
        alert("An unexpected error occurred. Please try again.");
    }
}

