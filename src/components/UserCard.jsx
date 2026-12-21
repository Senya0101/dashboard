import React from 'react';
import { Star, MapPin, Mail } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export const UserCard = ({
  user,
  isFavorite,
  onToggleFavorite,
  onOpen,
  onClose
}) => {
  return (
    <Card
      className="user-card"
      onMouseEnter={() => onOpen(user)}
      onMouseLeave={onClose}
    >
      <div className="user-card-top">
        <img
        src={user.image}
        alt={user.fullName}
        className="user-avatar"
        style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            objectFit: 'cover'
        }}
        />

        <Button
          variant="outline"
          style={{ padding: '6px', border: 'none', background: 'transparent' }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(user.id);
          }}
        >
          <Star
            size={18}
            fill={isFavorite ? '#f5b301' : 'none'}
            color={isFavorite ? '#f5b301' : '#9ca3af'}
          />
        </Button>
      </div>

      <h3 className="user-name">{user.fullName}</h3>

      <div className="user-meta">
        <span className={`gender-badge ${user.gender === 'male' ? 'male' : 'female'}`}>
          {user.gender === 'male' ? 'Мужчина' : 'Женщина'}
        </span>
        <span className="user-age">{user.age} лет</span>
      </div>

      <div className="user-info-row">
        <MapPin size={14} />
        <span>{user.country}, {user.city}</span>
      </div>

      <div className="user-info-row">
        <Mail size={14} />
        <span>{user.email}</span>
      </div>
    </Card>
  );
};