import React, { useState } from 'react';
import { Button } from './Button';

export const TodoForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('normal');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({ id: Date.now(), title, priority, completed: false });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Новая задача..."
        style={{ padding: '10px', flex: 1, border: '1px solid #ccc', borderRadius: '4px' }}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
      >
        <option value="normal">Обычный</option>
        <option value="high">Высокий</option>
      </select>
      <Button type="submit">Добавить</Button>
    </form>
  );
};