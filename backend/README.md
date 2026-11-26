# MoneyTrack - Spring Boot + MySQL + Spring Data JPA

## Stack
- Java 21, Spring Boot 3.4.1, Spring Web, Spring Data JPA/Hibernate, MySQL 8
- Existing HTML/CSS/JavaScript/Chart.js frontend retained
- BCrypt password hashing; each API query is scoped to the logged-in user's id
- Transactions, monthly budgets, custom categories, and uploaded PDF bills are stored in MySQL. PDF file bytes are stored as a LONGBLOB.

## Configure MySQL
1. Create database (optional; createDatabaseIfNotExist=true is enabled): `CREATE DATABASE moneytrack_db;`
2. Copy `src/main/resources/application.properties.example` to `src/main/resources/application.properties`.
3. Put your own MySQL username/password in the copied file.
4. Run backend from `backend`: `mvn spring-boot:run`.

## Run frontend
Serve the project root (the folder containing index.html, login.html and register.html) using VS Code Live Server on port 5500. API base URL is `http://localhost:8080/api` in `src/main/resources/static/js`.

## Important
- Do not open HTML as `file://`; use Live Server.
- Never commit `application.properties` or API keys.
- This starter keeps authentication simple for local learning: login returns a user id and the frontend stores it in sessionStorage. For production deployment, replace this with Spring Security + JWT or server-side sessions, HTTPS, stronger authorization, rate limiting, and CSRF strategy.
- Existing Gemini key was removed from the frontend because browser-exposed API keys are unsafe. Configure a server-side AI proxy before enabling Gemini chat.
- Theme choice and browser notification display preferences may remain browser-local; financial records are persisted in MySQL.
