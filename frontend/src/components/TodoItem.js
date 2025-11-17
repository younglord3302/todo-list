import React from 'react';
import { updateTodo, deleteTodo } from '../services/todoService';

const TodoItem = ({ todo, onTodoUpdated, onTodoDeleted }) => {
  const handleToggle = async () => {
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      onTodoUpdated();
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(todo._id);
      onTodoDeleted();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span onClick={handleToggle} style={{ cursor: 'pointer' }}>
        {todo.text}
      </span>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
};

export default TodoItem;
