# 📒 Contact Book App

A full-stack web application to manage contacts. Users can **add, view, and delete contacts** with pagination support. Built with **React** for the frontend and **Node.js + Express + SQLite** for the backend.  

---

## Features

- Add new contacts (name, email, phone)  
- View all contacts with pagination  
- Delete contacts  
- Client-side and server-side validation  
- Responsive design for desktop and mobile  

---

## Tech Stack

- **Frontend:** React, CSS, Axios  
- **Backend:** Node.js, Express.js, SQLite3  
- **Other:** CORS, dotenv  

---

## Project Structure

contact-book-app/
│
├─ backend/
│ ├─ index.js # Express server & API routes
│ ├─ contacts.db # SQLite database
│ └─ package.json
│
├─ frontend/
│ ├─ src/
│ │ ├─ components/ # Form, ContactList, Pagination
│ │ ├─ App.jsx
│ │ └─ index.css
│ └─ package.json
│
├─ .gitignore
└─ README.md 

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd contact-book-app 

Backend 
cd backend
npm install
node index.js 

Frontend 
cd frontend
npm install
npm run dev