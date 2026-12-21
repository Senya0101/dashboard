import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Star, Mail, Phone, MapPin, Calendar, Check, Edit2 } from 'lucide-react';
import { Button } from './Button';

export const UserModal = ({
  user,
  isOpen,
  isFavorite,
  onClose,
  onToggleFavorite,
  onUpdate,
  onModalEnter,
  onModalLeave
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    country: '',
    city: ''
  });

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        country: user.country || '',
        city: user.city || ''
      });
      setIsEditing(false);
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSave = () => {
    onUpdate({ ...user, ...form });
    setIsEditing(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onMouseEnter={onModalEnter}
      onMouseLeave={onModalLeave}
    >
      <div className="modal-body" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <div>
          <img
            src={user.image}
            alt={user.fullName}
            className="modal-avatar"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              objectFit: 'cover',
              display: 'block',
              flexShrink: 0
            }}
          />
        </div>

        <div className="modal-right" style={{ flex: 1 }}>
          {isEditing ? (
            <div className="edit-form" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Имя"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Телефон"
              />
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Адрес"
              />
              <input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="Страна"
              />
              <input
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Город"
              />
            </div>
          ) : (
            <>
              <h2 style={{ margin: '0 0 8px' }}>{user.fullName}</h2>

              <div className="user-meta modal-meta">
                <span className={`gender-badge ${user.gender === 'male' ? 'male' : 'female'}`}>
                  {user.gender === 'male' ? 'Мужчина' : 'Женщина'}
                </span>
                <span>{user.age} лет</span>
              </div>

              <div className="modal-info-list">
                <div className="modal-info-item">
                  <Mail size={16} />
                  <span>{user.email}</span>
                </div>
                <div className="modal-info-item">
                  <Phone size={16} />
                  <span>{user.phone}</span>
                </div>
                <div className="modal-info-item">
                  <MapPin size={16} />
                  <span>{user.address}</span>
                </div>
                <div className="modal-info-item">
                  <MapPin size={16} />
                  <span>{user.country}, {user.city}</span>
                </div>
                <div className="modal-info-item">
                  <Calendar size={16} />
                  <span>Дата рождения: {user.birthDate}</span>
                </div>
                <div className="modal-info-item">
                  <span>ID: {user.id}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="modal-footer">
        <Button variant="outline" onClick={() => onToggleFavorite(user.id)}>
          <Star
            size={16}
            fill={isFavorite ? '#3418b3' : 'none'}
            color={isFavorite ? '#115ba0' : '#411b0a'}
          />
          {isFavorite ? 'В избранном' : 'Добавить в избранное'}
        </Button>

        <div className="modal-footer-right">
          {isEditing ? (
            <Button onClick={handleSave}>
              <Check size={16} /> Сохранить
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit2 size={16} /> Редактировать
            </Button>
          )}

          <Button onClick={onClose}>Закрыть</Button>
        </div>
      </div>
    </Modal>
  );
};