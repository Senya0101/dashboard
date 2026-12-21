import React from 'react';
import { Button } from './Button';

export const TodoList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return <p style={{ color: '#888' }}></p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee' }}
        >
          <span
            onClick={() => onToggle(todo.id)}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              cursor: 'pointer',
              flex: 1
            }}
          >
            {todo.priority === 'high' ? '🔴 ' : '⚪ '}
            {todo.title}
          </span>

          <Button variant="danger" onClick={() => onDelete(todo.id)}>
            Удалить
          </Button>
        </li>
      ))}
    </ul>
  );
};