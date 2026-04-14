Here is a **clean professional README.md** for your **Document Conversion System**.
You can **copy-paste directly** into `README.md`.

---

# Document Conversion System

A **MERN Stack Document Conversion System** that allows users to upload, convert, rename, download, and manage files with a clean UI and admin control.

---

# Features

## User Module

* Upload files
* Convert files
* Rename files
* Download files
* View files
* Delete files
* Search files
* Profile management

## Admin Module

* View all users
* Activate / Deactivate users
* Admin profile management

---

# Tech Stack

### Frontend

* React
* Tailwind CSS
* Axios
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Conversion Tools

* Python
* Sharp
* PDFKit
* Custom Python Scripts

---

# Project Structure

```
document-conversion-system
│
├── frontend
├── backend
│   ├── uploads
│   ├── converted
│   └── python
│
├── README.md
└── .gitignore
```

---

# Prerequisites

Install the following before running:

* Node.js (v18 recommended)
* MongoDB (Local installation)
* Python (v3.8 or above)
* pip (Python package manager)

Check installation:

```
node -v
npm -v
python --version
pip --version
```

---

# Clone Repository

```
git clone https://github.com/affiance3026/document-conversion-system.git
cd document-conversion-system
```

---

# Backend Setup

Navigate to backend:

```
cd backend
```

Install dependencies:

```
npm install
```

---

# Frontend Setup

Open new terminal:

```
cd frontend
npm install
```

---

# Python Dependencies

Navigate to backend:

```
cd backend
```

Install required python packages:

```
pip install pillow
pip install reportlab
pip install python-docx
pip install PyPDF2
pip install pdf2docx
```

---

# Create Required Folders

Inside backend create folders:

```
backend/uploads/uploaded
backend/converted
```

These folders store:

* Uploaded files
* Converted files

---

# Environment Variables

Create `.env` file inside **backend**

```
backend/.env
```

Add:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/document-conversion
JWT_SECRET=your_secret_key
```

---

# Run MongoDB

Start MongoDB:

Windows:

```
mongod
```

Or open MongoDB Compass.

---

# Run Backend

Inside backend:

```
npm run dev
```

Expected output:

```
Server running on port 5000
MongoDB Connected
```

---

# Run Frontend

Open new terminal:

```
cd frontend
npm start
```

App runs at:

```
http://localhost:3000
```

---

# API Endpoints

## Auth

* POST /api/auth/register
* POST /api/auth/login

## Files

* POST /api/files/upload
* GET /api/files/uploaded
* GET /api/files/converted
* DELETE /api/files/:id
* PUT /api/files/rename/:id
* GET /api/files/download/:id
* GET /api/files/view/:id

## Convert

* POST /api/convert/convert

---

# Features Included

* Dark theme UI
* Dynamic conversion formats
* Search files
* Rename modal
* File size restriction (10MB)
* Admin dashboard

---

# .gitignore

Recommended `.gitignore`:

```
node_modules
.env
uploads
converted
*.log
__pycache__
*.pyc
```

---

# Running the Project (Quick Start)

```
git clone repo
cd backend
npm install
cd ../frontend
npm install

Create .env

Create uploads & converted folders

Run backend
npm run dev

Run frontend
npm start
```

---

# Author

Ullas

---

# License

This project is for educational purposes.
