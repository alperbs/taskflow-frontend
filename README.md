# Taskflow – Frontend (React + Vite)
Looking for Erasmus+ Internship – Full-Stack Development


A modern and responsive task management frontend built using React, Vite, Axios, and a clean component-based architecture. 
This project is the client-side of the full-stack Taskflow application.The frontend communicates with the Taskflow Backend API to provide CRUD operations for tasks, user interactions, and a clean, intuitive UI.

Features:
Create, update, delete and list tasks
Real-time UI updates
Axios-based API communication
Modular and reusable React components
Custom hooks for API calls
Responsive layout for all screen sizes
Error + loading states
Clean folder structure with separation of concerns
Environment variable support for API URL

Example Component
const TaskItem = ({ task, onDelete }) => {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
};

Login Screen
<img width="1129" height="988" alt="login screen" src="https://github.com/user-attachments/assets/88340646-83d1-41c1-b195-df6d98d74a16" />

Logged In Screen
<img width="1307" height="991" alt="logged in screen" src="https://github.com/user-attachments/assets/f9e6b25b-9f0c-4b17-8fba-0affb763ce0c" />


