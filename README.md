<<<<<<< HEAD
Notes Management System

A simple and responsive web-based Notes Management System that allows users to create, view, edit, delete, and search text-based notes.

This project demonstrates basic CRUD (Create, Read, Update, Delete) functionality using Vue.js, Node.js, Express.js, and SQLite.

Features
Create Notes: Add new notes with a title and content.
Read Notes: View all saved notes.
Update Notes: Edit existing notes.
Delete Notes: Remove unwanted notes.
Search Notes: Search notes by title or content.
Data Persistence: Store notes permanently using SQLite.
Responsive Interface: Supports desktop and mobile screens.
Technologies Used
Component	Technology
Frontend	Vue.js 3
Backend	Node.js
API Framework	Express.js
Database	SQLite
Database Library	better-sqlite3
Styling	CSS
Development Tool	Visual Studio Code
Project Structure
text
notes-management-system/
│
├── frontend/
│   ├── src/
│   │   └── App.vue
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── database.js
│   ├── notes.db
│   └── package.json
│
└── README.md

Installation and Setup
Prerequisites

Make sure the following software is installed:

Node.js
npm
Visual Studio Code
1. Clone the Repository
bash
git clone (https://github.com/JUNJUE1/Simple-File-Management-System)


Navigate into the project folder:

bash
cd notes-management-system

2. Set Up the Backend

Navigate to the backend directory:

bash
cd backend


Install dependencies:

bash
npm install


Start the backend server:

bash
npm run dev


The backend API will run at:

http://localhost:3000

3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

bash
cd frontend


Install dependencies:

bash
npm install


Create a .env file inside the frontend directory:

env
VITE_API_URL=http://localhost:3000/api/notes


Start the Vue development server:

bash
npm run dev


Open the application in your browser:

http://localhost:5173

REST API Endpoints
Method	Endpoint	Description
GET	/api/notes	Retrieve all notes
POST	/api/notes	Create a new note
PUT	/api/notes/:id	Update an existing note
DELETE	/api/notes/:id	Delete a note
Database

This project uses SQLite as its database.

The notes table contains the following fields:

Field	Data Type	Description
id	INTEGER	Primary key
title	TEXT	Note title
content	TEXT	Note content
created_at	DATETIME	Creation timestamp
updated_at	DATETIME	Last update timestamp

The SQLite database file is automatically created when the backend starts.

Testing

The following functionalities can be tested:

Create a new note.
View saved notes.
Edit an existing note.
Delete a note.
Search notes by title or content.
Refresh the browser to verify data persistence.
Future Improvements
User authentication and registration.
Categories and tags for notes.
Improved search and filtering.
Docker containerization.
Online deployment.
Author

Developed as a full-stack web application project using Vue.js, Node.js, Express.js, and SQLite.

License

This project is created for educational and learning purposes.
=======
# Simple-File-Management-System
A full-stack Notes Management System using Vue.js, Node.js, Express and SQLite.
>>>>>>> eedf7935f4bca75f8fe3e5c2cc43ec8969b6ea2c
