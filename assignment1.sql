-- Q1. Create a database named mern_web_db and select it for further operations.

SHOW DATABASES;
CREATE DATABASE mern_web_db;
USE mern_web_db;

-- Table 1: departments
CREATE TABLE departments(department_id INT PRIMARY KEY AUTO_INCREMENT, department_name VARCHAR(50) UNIQUE NOT NULL, location VARCHAR(50) NOT NULL);

-- Table 2: users
CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT, 
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL, 
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT, FOREIGN KEY (department_id) REFERENCES departments(department_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

-- Q2. Insert the following records into both tables using multiple-row INSERT statements.
-- Departments Table
insert into departments(department_name, location) values ('IT', 'Pune');
insert into departments(department_name, location) values ('HR', 'Mumbai');
insert into departments(department_name, location) values ('Finance', 'Nashik');
insert into departments(department_name, location) values ('Marketing', 'Nagpur');
insert into departments(department_name, location) values ('Sales', 'Kolhapu');

-- Users Table
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Rahul','Patil','rahul@example.com','9000000001','Pune','Admin',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Priya','Sharma','priya@example.com','9000000002','Mumbai','Staff',2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Amit','Deshmukh','amit@example.com','9000000003','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Sneha','Joshi','sneha@example.com','9000000004','Nashik','Staff',3);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Rohan','Shinde','rohan@example.com','9000000005','Mumbai','Admin',2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Neha','Pawar','neha@example.com','9000000006','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Akash','Kadam','akash@example.com','9000000007','Nagpur','Staff',4);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Pooja','Jadhav','pooja@example.com','9000000008','Kolhapur','Staff',5);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Aditya','More','aditya@example.com','9000000009','Pune','Staff',1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values('Sakshi','Kulkarni','sakshi@example.com','9000000010','Mumbai','Admin',2);

-- Q3. Display all records from both the users and departments tables.

SELECT * FROM users;
SELECT * FROM departments;

-- Q4. Display only the first name, last name, email and phone number of all users.

SELECT first_name, last_name, email, phone FROM users;

-- Q5. Display all users belonging to Pune.

SELECT * FROM users WHERE city = 'Pune';

-- Q6. Display all active STAFF members belonging to Pune.

SELECT * FROM users WHERE city = 'Pune' AND role = 'STAFF' AND is_active = TRUE;

-- Q7. Display all users belonging to either Mumbai or Nashik.

SELECT * FROM users WHERE city IN ('Mumbai', 'Nashik');

-- Q8. Display all users in ascending order of their first name.

SELECT * FROM users ORDER BY first_name ASC;

-- Q9. Display the five most recently added users based on their ID.

SELECT * FROM users ORDER BY id DESC LIMIT 5;

-- Q10. Display the first name, last name and department name of all users along with their respective departments.

SELECT users.first_name, users.last_name, departments.department_name FROM users INNER JOIN departments ON users.department_id = departments.department_id;

-- Q11. Display the first name, last name and email of all users working in the IT department.

SELECT users.first_name, users.last_name, users.email FROM users INNER JOIN departments ON users.department_id = departments.department_id WHERE departments.department_name = 'IT';

-- Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.

SELECT users.first_name, users.last_name, departments.location FROM users INNER JOIN departments ON users.department_id = departments.department_id WHERE departments.location = 'Mumbai';

-- Q13. Display the first name, last name and department name of all users having the ADMIN role along with their respective departments.

SELECT users.first_name, users.last_name, departments.department_name FROM users INNER JOIN departments ON users.department_id = departments.department_id WHERE users.role = 'ADMIN';

-- Q14. Display the first name, last name, user city and department name of all users belonging to Pune.

SELECT users.first_name, users.last_name, users.city, departments.department_name FROM users INNER JOIN departments ON users.department_id = departments.department_id WHERE users.city = 'Pune';

-- Q15. Display all users along with their department names, sorted alphabetically by department name.

SELECT users.*, departments.department_name FROM users INNER JOIN departments ON users.department_id = departments.department_id ORDER BY departments.department_name ASC;
