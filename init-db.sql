-- Your database initialisation SQL here
SELECT DATABASE();

drop table if exists persons ;

CREATE TABLE persons  (
                       id INT AUTO_INCREMENT PRIMARY KEY,
                       username VARCHAR(255) UNIQUE NOT NULL,
                       password_hash VARCHAR(255) NOT NULL,
                       real_name VARCHAR(255),
                       dob DATE,
                       bio TEXT,
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO persons (username, password_hash, real_name, dob, bio)
VALUES
    ('john_cena', '$2b$10$hashedpasswordexample1', 'John Cena', '1994-05-15', 'A software engineer who loves blogging.'),
    ('jane_mike', '$2b$10$hashedpasswordexample2', 'Jane mike', '1985-03-22', 'A travel enthusiast and content creator.'),
    ('mark_ant', '$2b$10$hashedpasswordexample3', 'Mark ant', '1997-07-10', 'A tech geek sharing coding tips and tricks.');