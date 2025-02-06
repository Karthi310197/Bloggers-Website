TODO: Special setup notes.


Web Project Completed

-->Set up the database (MariaDB) and ensure it is connected.
-->After connecting, run app.js.
-->The server will start, and then open Microsoft Edge.
-->Run the website on localhost:3000.
-->Run npm install to install the necessary dependencies, e.g., Multer.
-->Blogger App Functionality

User Registration & Authentication:

-->The Blogger app will load.
-->The user must first register on the website by filling in the required fields.
-->Cross-check the user table in the database to ensure the information is updated.
-->The password is securely hashed and cannot be retrieved from the database.
-->Once registered, the user can log in to access the Articles Page.


Article Management:

-->The Articles Page contains a Logout button and a Delete button.
-->Users can create a post by selecting an image, adding a title and content, and clicking Submit.
-->Cross-check the articles table in the database to ensure the post is recorded.
-->Additional features like Edit, Delete, and View Comments buttons are available for managing articles.

Comments Section:

-->Clicking on View Comments navigates to the Comments Page.
-->Users can post comments under an article.
-->A Delete button allows users to remove their comments.

Database Updates:

-->Articles, likes, and comments are automatically stored in the database.
-->Users can delete their posts or comments, and the corresponding records will be removed from the database.
-->If a user deletes their account, all related information will be erased from the database.

User Profile Management

-->Users can update their Username, Date of Birth, Real Name, and User ID, except for their password.
-->This can be done using the Edit User option.

Additional Features

-->A scroll-up arrow has been added for easy navigation.
-->Special CSS styling has been implemented for an enhanced user experience.

Final Testing

-->Based on my testing, the app runs without any errors.
-->It is highly responsive and functions as expected.

