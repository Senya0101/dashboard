import React from 'react';
import { Star } from 'lucide-react';
import { Button } from './Button';

export const UserTable = ({
  users,
  favorites,
  onToggleFavorite,
  onOpen,
  onClose
}) => {
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th></th>
            <th>Пользователь</th>
            <th>Пол</th>
            <th>Возраст</th>
            <th>Страна / Город</th>
            <th>Email</th>
            <th>Телефон</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => {
            const isFav = favorites.includes(user.id);

            return (
              <tr
                key={user.id}
                onMouseEnter={() => onOpen(user)}
                onMouseLeave={onClose}
              >
                <td>
                  <Button
                    variant="outline"
                    style={{ padding: '4px', border: 'none', background: 'transparent' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(user.id);
                    }}
                  >
                    <Star
                      size={16}
                      fill={isFav ? '#b3a580' : 'none'}
                      color={isFav ? '#706545' : '#9ca3af'}
                    />
                  </Button>
                </td>

                <td>
                  <div className="table-user-cell">
                    <img
                    src={user.image}
                    alt={user.fullName}
                    className="table-avatar"
                    style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '25%',
                        objectFit: 'cover'
                    }}    
                    />
                    <span>{user.fullName}</span>
                  </div>
                </td>

                <td>{user.gender === 'male' ? 'Мужчина' : 'Женщина'}</td>
                <td>{user.age}</td>
                <td>{user.country}, {user.city}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};