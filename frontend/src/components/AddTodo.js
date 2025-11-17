import React, { useState } from 'react';
import { createTodo } from '../services/todoService';

const AddTodo = ({ onTodoAdded }) => {
  const [text, setText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim()) {
      try {
        await createTodo({ text });
        setText('');
        onTodoAdded();
      } catch (error) {
        console.error('Error creating todo:', error);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo"
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddTodo;
