document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get("id");

    if (!articleId) {
        // Alert and redirect if no article ID is found in the URL
        alert("No article selected!");
        window.location.href = "/articles";
        return;
    }

    fetchArticleDetails(articleId);
    fetchComments(articleId);

    const commentForm = document.getElementById("comment-form");
    if (commentForm) {
        commentForm.addEventListener("submit", (event) =>
            handleCommentSubmit(event, articleId)
        );
    }
});

async function fetchArticleDetails(articleId) {
    try {
        const response = await fetch(`/api/articles/${articleId}`);
        if (response.ok) {
            const article = await response.json();
            document.getElementById("article-title").textContent = article.title;
            document.getElementById("article-content").textContent = article.content;
        } else if (response.status === 404) {
            alert("Article not found!");
            window.location.href = "/articles";
        } else {
            alert("Failed to load article details.");
        }
    } catch (error) {
        console.error("Error fetching article details:", error);
        alert("An error occurred while fetching article details.");
    }
}

