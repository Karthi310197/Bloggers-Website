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
                const imageUrl = article.image_url ? ('/uploads/'+ article.image_url) : '/uploads/default.jpg';
                const articleDiv = document.createElement("div");
                articleDiv.className = "article";
                articleDiv.innerHTML = `
                    <h3>${article.title}</h3>
                    <p>${article.content}</p>
                    <img src="${imageUrl}" alt="image" width="600" height="300" />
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
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content })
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

