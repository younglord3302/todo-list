# MERN Todo List App

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) Todo List application.

## Features

- Add new todos
- Mark todos as complete/incomplete
- Delete todos
- Responsive UI

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Frontend
- React.js
- Axios for API calls
- CSS for styling

## Getting Started

### Prerequisites
- Node.js(16+)
- MongoDB(4.0+)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd mern-todo-app
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd ../frontend
   npm install
   ```

4. Start MongoDB:
   ```
   # Make sure MongoDB is running on localhost:27017
   ```

5. Start the backend server:
   ```
   cd backend
   npm start
   # Server will run on http://localhost:5000
   ```

6. Start the frontend (in a new terminal):
   ```
   cd frontend
   npm start
   # Opens at http://localhost:3000
   ```

## API Endpoints

- GET /api/todos - Get all todos
- POST /api/todos - Create a new todo
- PUT /api/todos/:id - Update todo status
- DELETE /api/todos/:id - Delete a todo

## Environment Variables

Create a `.env` file in the backend directory:
```
MONGO_URI=mongodb://localhost:27017/mern-todo
```

## Project Structure

```
mern-todo-app/
├── backend/
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todos.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── TodoList.js
    │   │   ├── TodoItem.js
    │   │   └── AddTodo.js
    │   ├── services/
    │   │   └── todoService.js
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
