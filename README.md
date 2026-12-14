# React Final Exam – Student Information Web Application

A basic Student Information web application built with **React JS** (using Vite).
It uses React components, JSX, `useState`, props, and event handling.

## Features

- Add student information (Name, Student ID, and Course)
- Display all student records in a table
- Delete a single student record
- Clear all student records
- Validation: all fields are required and Student IDs must be unique

## Project Structure

```
react-final-exam/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── StudentForm.jsx
        ├── StudentList.jsx
        └── StudentItem.jsx
```

## How to Run the Application

### Requirements

- [Node.js](https://nodejs.org/) (version 18 or later)
- npm (comes with Node.js)

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/react-final-exam.git
   ```
2. Go into the project folder:
   ```bash
   cd react-final-exam
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually http://localhost:5173) in your browser.

## How to Use

1. Fill in the **Name**, **Student ID**, and **Course** fields, then click **Add student**.
2. The record appears in the **Student records** table.
3. Click **Delete** on a row to remove that student.
4. Click **Clear all** to remove every record.

## Author

Your Name – Your Course/Section
