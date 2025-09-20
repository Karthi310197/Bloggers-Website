-- Your database initialisation SQL here
SELECT DATABASE();



drop table if exists users ;


CREATE TABLE users (
                       id            INT AUTO_INCREMENT PRIMARY KEY,
                       user_id       INT unique,-- Auto-generates
                       username      VARCHAR(255) UNIQUE NOT NULL,
                       password_hash VARCHAR(255) NOT NULL,
                       real_name     VARCHAR(255),
                       dob           DATE,
                       bio           TEXT,
                       created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


drop table if exists articles ;
CREATE TABLE articles (
                          id INT AUTO_INCREMENT PRIMARY KEY,
                          user_id INT NOT NULL,
                          title VARCHAR(255) NOT NULL,
                          content TEXT NOT NULL,
                          image_url VARCHAR(255),
                          likes INT DEFAULT 0,
                          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

drop table if exists commentsblog  ;
CREATE TABLE commentsblog (
                          id INT AUTO_INCREMENT PRIMARY KEY,
                          article_id INT NOT NULL,
                          user_id INT NOT NULL,
                          content TEXT NOT NULL,
                          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                          FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
                          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);