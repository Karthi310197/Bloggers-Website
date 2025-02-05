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

