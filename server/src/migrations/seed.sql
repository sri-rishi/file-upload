INSERT INTO users (name, email, password_hash, role) VALUES
('Admin', 'admin@example.com', '$2a$10$W8dZ0jWm6mJ2Rk8u5s6QpO6p1h5p3r9w8X9x9aZ0s4v1D7c8l2Gwe', 'admin'),
('Alice', 'alice@example.com', '$2a$10$W8dZ0jWm6mJ2Rk8u5s6QpO6p1h5p3r9w8X9x9aZ0s4v1D7c8l2Gwf', 'user');
INSERT INTO issues (title, description, user_id) VALUES ('Sample issue with attachment', 'This issue will show an attachment', 2);
