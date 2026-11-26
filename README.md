# Montera
A Personal Finance Tracker built using HTML, CSS, JavaScript, Spring Boot, Spring Data JPA, and MySQL to manage income, expenses, budgets, and financial reports.

A web-based personal finance management application that helps users track income, expenses, manage monthly budgets, and monitor their financial activities through an interactive dashboard.

## 📌 About The Project

Personal Finance Tracker is designed to make personal money management simple and efficient. Users can record their daily transactions, organize expenses by categories, monitor their budgets, and analyze their spending habits.

The application uses a Java Spring Boot backend with Spring Data JPA and MySQL to manage and store financial data.

## ✨ Features

- 🔐 User Registration and Login
- 💵 Income Management
- 💸 Expense Management
- 📊 Interactive Financial Dashboard
- 🗂️ Category-wise Expense Tracking
- 📅 Monthly Budget Management
- 🔍 Search and Filter Transactions
- 📈 Financial Reports and Charts
- 💾 MySQL Database Integration
- 🔗 REST API Integration

## 🛠️ Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API

### Database
- MySQL

### Tools
- IntelliJ IDEA
- Visual Studio Code
- Maven
- Git
- GitHub

## 📸 Screenshots

Add your project screenshots inside the `screenshots` folder.

## Dashboard
![Dashboard Screenshot](images/Dashboard.png)

## Login Page
![Login Screenshot](images/Login.png)

## Transactions
![Transactions Screenshot](images/Register.png)


## ⚙️ Installation and Setup

### 1. Clone the Repository

bash
git clone https://github.com/vcetsachin/Personal-Finance-Tracker.git


### 2. Open the Project

Open the project in IntelliJ IDEA or your preferred IDE.

### 3. Configure MySQL

Create a database:

sql
CREATE DATABASE personal_finance_tracker;


Configure your database credentials in:

backend/src/main/resources/application.properties`

Example:

properties
spring.datasource.url=jdbc:mysql://localhost:3306/personal_finance_tracker
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true


### 4. Run the Spring Boot Application

Navigate to the backend directory:

bash
cd backend


Run the application:

bash
mvn spring-boot:run


Backend runs at:

http://localhost:8080

### 5. Access the Application

If the frontend is configured inside Spring Boot's `static` folder, open:

http://localhost:8080/

## 🎯 Project Objective

The objective of this project is to help users manage their personal finances, understand their spending patterns, track savings, and make better financial decisions.

## 👨‍💻 Developer

**Sachin Prakash Rathod**

BE Computer Engineering

GitHub: [GITHUB_PROFILE](https://github.com/vcetsachin)

---

⭐ If you find this project useful, consider giving it a star!


