# JALA Employee Management System

A full-stack Employee Management System developed as part of the JALA Technologies Developer Assessment.

The application is designed to manage employee records through a React frontend, FastAPI backend, and MongoDB Atlas database.

## Technology Stack

**Frontend**
- React.js
- JavaScript
- CSS
- Axios
- React Router

**Backend**
- Python
- FastAPI
- Pydantic
- Uvicorn

**Database**
- MongoDB Atlas
- PyMongo

## Project Structure

```text
JALA_Assessment/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   └── employees.py
│   │   ├── database.py
│   │   ├── main.py
│   │   └── models.py
│   ├── .env
│   └── update_imported_employees.py
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── .gitignore
```

## Implemented Features

### Backend
- MongoDB Atlas database connection.
- Create employee records.
- Retrieve all employees.
- Retrieve an individual employee by ID.
- Update employee records.
- Delete employee records.
- Search employees by name, email, mobile number, or employee ID.
- Input validation using Pydantic.

### Frontend
- React application setup.
- Employee list page.
- Display employee information from the backend.
- Search employees.
- Delete employee records.
- Responsive table layout.

## Database

The application uses MongoDB Atlas.

Database: `JALA_Assessment`

Collection: `employees`

Employee records include personal information, contact details, location, gender, and skills.

## Running the Application

### 1. Start the Backend

Open a terminal:

```bash
cd backend
```

Activate the virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi uvicorn pymongo python-dotenv python-multipart
```

Start the server:

```bash
uvicorn app.main:app --reload
```

Backend API:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 2. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend:

`http://localhost:5173`

## Environment Configuration

Create a `.env` file inside the backend directory:

```env
MONGODB_URL=your_mongodb_connection_string
DATABASE_NAME=JALA_Assessment
```

Replace the connection string with your own MongoDB Atlas connection string.

Never commit your actual `.env` file or database credentials.

## Project Status

This project is currently under development.

Upcoming features include:
- Employee creation and editing through the frontend.
- Additional employee management options.
- JALA assessment menu functionalities.
- Image upload and download.
- Autocomplete, collapsible content, tooltips, and popups.
- Links, CSS properties, and frames.
- Additional testing and improvements.

## Developer Assessment

Developed for the JALA Technologies Full Stack Developer Assessment.